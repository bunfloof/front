"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { motion } from "motion/react";
import { SignalBar, pingToSignalState } from "./SignalBar";
import {
  createPingSocket,
  onPageReturn,
  type PingSocket,
} from "@/lib/pingSocket";
import { SectionEdge } from "@/components/ui/section-edge";
import { SectionTitle } from "@/components/ui/section-title";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
const lakesUrl =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_lakes.geojson";

type TipEdge = "top" | "bottom" | "left" | "right";

interface Location {
  name: string;
  coordinates: [number, number]; // [longitude, latitude] for the dot
  arrowCoordinates: [number, number]; // [longitude, latitude] where the arrow tip should be locked - arrow points to the dot from here
  tipEdge: TipEdge; // Which edge the arrow is on (top/bottom/left/right)
  tipOffset: number; // Precise pixel offset from center along the edge (positive/negative for fine-tuning)
  websocketUrl: string; // WebSocket URL for ping measurement
}

const locations: Location[] = [
  {
    name: "Los Angeles",
    coordinates: [-118.2437, 34.0522],
    arrowCoordinates: [-118.2437, 34.0521], // Arrow tip locked here
    tipEdge: "right", // Arrow on right edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://los-angeles.ca.viterbi.foxomy.com/ws?",
  },
  {
    name: "Dallas",
    coordinates: [-96.8066, 32.7767],
    arrowCoordinates: [-96.8066, 32.7767 + 0.4222], // Arrow tip locked here
    tipEdge: "bottom", // Arrow on bottom edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://dallas.tx.viterbi.foxomy.com/ws?",
  },
  {
    name: "San Jose",
    coordinates: [-121.9681, 37.3382],
    arrowCoordinates: [-121.9681, 37.5382], // Arrow tip locked here
    tipEdge: "right", // Arrow on bottom edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://san-jose.ca.viterbi.furweb.com/ws",
  },
  {
    name: "New York",
    coordinates: [-74.006, 40.7128],
    arrowCoordinates: [-73.706, 40.7128], // Arrow tip locked here
    tipEdge: "left", // Arrow on left edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://speedtest.is.cc.prod.hosts.ooklaserver.net:8080/ws?",
  },
  {
    name: "Frankfurt",
    coordinates: [8.6821, 50.1109],
    arrowCoordinates: [8.6821, 50.3555], // Arrow tip locked here
    tipEdge: "bottom", // Arrow on bottom edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://frankfurt.de.viterbi.foxomy.com/ws?",
  },
  {
    name: "Helsinki",
    coordinates: [24.9384, 60.1699],
    arrowCoordinates: [24.9384, 60.3699], // Arrow tip locked here
    tipEdge: "bottom", // Arrow on bottom edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://speedtest-hki.netplaza.fi:8080/ws?",
  },
  {
    name: "Ho Chi Minh",
    coordinates: [106.8412, 10.8231],
    arrowCoordinates: [107.2412, 10.8231], // Arrow tip locked here
    tipEdge: "left", // Arrow on left edge of badge
    tipOffset: 0, // Centered on that edge
    websocketUrl: "wss://vst.powernet.vn:8080/ws?",
  },
];

// The list beside the map, grouped by continent.
const regions = [
  {
    name: "North America",
    cities: ["Los Angeles", "Dallas", "San Jose", "New York"],
  },
  { name: "Europe", cities: ["Frankfurt", "Helsinki"] },
  { name: "Asia", cities: ["Ho Chi Minh"] },
];

// Map colors follow the homepage palette (--home-map-* in globals.css), so
// the section changes tone with the "home-light" class like every other one.
const SEA = "var(--home-map-sea)";
const LAND = "var(--home-map-land)";
const TAG = "var(--home-map-tag)";
const landStyle = { fill: LAND, stroke: SEA, strokeWidth: 0.5, outline: "none" };
const lakeStyle = { fill: SEA, stroke: "none", outline: "none" };

// Below this width the title and list sit above the map instead of over it.
const OVERLAY_MIN_WIDTH = 1024;

// Initial map position and zoom - CUSTOMIZE THESE VALUES
const INITIAL_POSITION = {
  coordinates: [0, 20] as [number, number],
  zoom: 1,
};

// Badge styling constants - CUSTOMIZE THESE VALUES
const BADGE_HEIGHT = 28; // Change this to adjust badge height
const ARROW_SIZE = 8; // Size of the arrow triangle (increased from 6)
// The badge as it is drawn (a 24px line of text with 5px above and below),
// as tall as the original badge so the arrow tips stay where they were tuned.
const BADGE_BOX_HEIGHT = 34;
const ELEMENT_SCALE = 0.7; // Global scale for badges and dots (adjust this to change size)

export function ServerLocationsSection() {
  const [position, setPosition] = useState(INITIAL_POSITION);
  const [responsiveScale, setResponsiveScale] = useState(ELEMENT_SCALE);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Initialize with null for each location to show polling state
  const [pings, setPings] = useState<Record<string, number | null>>(() => {
    const initialPings: Record<string, number | null> = {};
    locations.forEach((location) => {
      initialPings[location.name] = null;
    });
    return initialPings;
  });
  const [pollingBar, setPollingBar] = useState(0);
  const [pollingDirection, setPollingDirection] = useState(1);

  // One self-reconnecting ping connection per location (see lib/pingSocket)
  const pingSocketsRef = useRef<PingSocket[]>([]);

  // Track if we've already auto-navigated to lowest ping location on initial load
  const hasAutoNavigated = useRef(false);

  // Adjust scale based on screen size to keep elements visible
  useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;
      // Smaller screens need LARGER scale to compensate for compression
      if (width < 640) {
        setResponsiveScale(ELEMENT_SCALE * 1.8); // Mobile: 80% larger
      } else if (width < 768) {
        setResponsiveScale(ELEMENT_SCALE * 1.5); // Small tablet: 50% larger
      } else if (width < 1024) {
        setResponsiveScale(ELEMENT_SCALE * 1.2); // Tablet: 20% larger
      } else {
        setResponsiveScale(ELEMENT_SCALE); // Desktop: normal
      }
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Polling bar animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPollingBar((prev) => {
        const next = prev + pollingDirection;
        if (next >= 5) {
          setPollingDirection(-1);
          return 3; // Bounce back immediately to avoid displaying bar 4 twice
        }
        if (next < 0) {
          setPollingDirection(1);
          return 1; // Bounce back immediately to avoid skipping bar 0
        }
        return next;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [pollingDirection]);

  // Measure the ping to every location for as long as the section is on the
  // page. Each connection reopens by itself when it drops; coming back to the
  // page or getting the network back makes the ones that are waiting try at
  // once instead of sitting out the rest of their retry delay.
  useEffect(() => {
    const sockets = locations.map((location) =>
      createPingSocket(location.websocketUrl, (reading) =>
        setPings((prev) => ({ ...prev, [location.name]: reading }))
      )
    );
    pingSocketsRef.current = sockets;
    const stopListening = onPageReturn(() =>
      sockets.forEach((socket) => socket.wake())
    );

    return () => {
      stopListening();
      sockets.forEach((socket) => socket.close());
      pingSocketsRef.current = [];
    };
  }, []);

  // "Refresh ping times": back to the measuring state, on fresh connections
  const startPingMeasurements = useCallback(() => {
    pingSocketsRef.current.forEach((socket) => socket.restart());
  }, []);

  const handleLocationClick = (location: Location) => {
    // Offset the coordinates to the right to account for the overlay on the left
    // (there is none on narrow screens, where the list sits above the map).
    // Longitude offset: positive moves west, negative moves east
    const longitudeOffset = window.innerWidth >= OVERLAY_MIN_WIDTH ? -15 : 0;

    // Enable smooth transition
    setIsTransitioning(true);

    // Smoothly transition to the new position
    const startPosition = { ...position };
    const endPosition = {
      coordinates: [
        location.coordinates[0] + longitudeOffset,
        location.coordinates[1],
      ] as [number, number],
      zoom: 4,
    };

    const duration = 250; // 1 second
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-in-out)
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      setPosition({
        coordinates: [
          startPosition.coordinates[0] +
            (endPosition.coordinates[0] - startPosition.coordinates[0]) * eased,
          startPosition.coordinates[1] +
            (endPosition.coordinates[1] - startPosition.coordinates[1]) * eased,
        ],
        zoom:
          startPosition.zoom + (endPosition.zoom - startPosition.zoom) * eased,
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsTransitioning(false);
      }
    };

    requestAnimationFrame(animate);
  };

  // Auto-navigate to lowest ping location on initial load only
  useEffect(() => {
    // Skip if we've already auto-navigated
    if (hasAutoNavigated.current) return;

    // Check if we have at least one valid ping (not null and not error)
    const validPings = Object.entries(pings).filter(
      ([_, ping]) => ping !== null && ping >= 0
    );

    // Wait until we have at least one valid ping
    if (validPings.length === 0) return;

    // Find the location with the lowest ping
    const lowestPingEntry = validPings.reduce((lowest, current) => {
      return current[1]! < lowest[1]! ? current : lowest;
    });

    const lowestPingLocationName = lowestPingEntry[0];
    const lowestPingLocation = locations.find(
      (l) => l.name === lowestPingLocationName
    );

    if (lowestPingLocation) {
      // Mark as navigated so we don't do this again
      hasAutoNavigated.current = true;

      // Small delay to let the UI settle
      setTimeout(() => {
        handleLocationClick(lowestPingLocation);
      }, 500);
    }
  }, [pings]);

  const byPing = (a: Location, b: Location) => {
    const pingA = pings[a.name];
    const pingB = pings[b.name];
    // Put null/error pings at the end
    if (pingA === null || pingA < 0) return 1;
    if (pingB === null || pingB < 0) return -1;
    return pingA - pingB;
  };

  return (
    // The map is the whole section: it runs edge to edge, under the uneven
    // edge at its bottom.
    <section
      id="locations"
      className="relative scroll-mt-16 bg-home-map-sea"
    >
      {/* Title and locations: over the left of the map, above it on narrow screens */}
      <div className="pointer-events-none relative z-10 flex items-center pt-[58px] pb-2 min-[1024px]:absolute min-[1024px]:inset-0 min-[1024px]:bg-linear-to-r min-[1024px]:from-home-map-sea min-[1024px]:from-42% min-[1024px]:to-transparent min-[1024px]:to-70% min-[1024px]:pt-0 min-[1024px]:pb-[6.6vw]">
        <div className="home-container">
          <div className="pointer-events-auto max-w-[520px]">
            <SectionTitle
              scribble="locations"
              className="mb-[26px] text-[30px]/[1.2]"
            >
              Seven locations on three continents
            </SectionTitle>
            <p className="mb-7 max-w-[440px]">
              Low latency servers worldwide for your players. Click on a
              location below to focus the map on it.
            </p>

            {/* Locations by continent, fastest first */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
              {regions.map((region) => (
                <div key={region.name}>
                  <h3 className="mb-2.5 text-[12px] text-home-muted">
                    {region.name}
                  </h3>
                  <div className="flex flex-col gap-2">
                    {locations
                      .filter((l) => region.cities.includes(l.name))
                      .sort(byPing)
                      .map((location) => {
                        const ping = pings[location.name];
                        const signalState = pingToSignalState(ping);
                        const pingText =
                          ping === null
                            ? "..."
                            : ping < 0
                            ? "—"
                            : `${Math.round(ping)}ms`;
                        return (
                          <motion.button
                            key={location.name}
                            layout
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                            onClick={() => handleLocationClick(location)}
                            className="group flex w-full cursor-pointer items-center gap-3 text-left"
                          >
                            <span className="whitespace-nowrap text-home-ink group-hover:underline">
                              {location.name}
                            </span>
                            <SignalBar
                              state={signalState}
                              pollingBar={pollingBar}
                              pixelSize={2}
                            />
                            <span className="font-mono text-[12px] text-home-muted">
                              {pingText}
                            </span>
                          </motion.button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={startPingMeasurements}
              className="mt-6 cursor-pointer text-[12.5px] text-home-link underline"
            >
              Refresh ping times
            </button>
          </div>
        </div>
      </div>

      {/* Full-width map. The uneven edge lies over its lowest 6.6vw. */}
      <div className="relative h-[calc(340px+6.6vw)] w-full select-none min-[1024px]:h-[calc(600px+6.6vw)]">
        {/* Land fades in, instead of starting on a straight line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-home-map-sea to-transparent"
        />
        <ComposableMap
          projection="geoMercator"
          className="h-full w-full"
          projectionConfig={{
            scale: 147,
            center: [0, 20],
          }}
        >
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            onMoveEnd={(newPosition) => {
              // Only update position if user is manually dragging (not during our custom animation)
              if (!isTransitioning) {
                setPosition(newPosition);
                // Console log for finding your desired initial position
                console.log("📍 Map Position:", {
                  coordinates: newPosition.coordinates,
                  zoom: newPosition.zoom,
                });
                console.log(
                  "💡 Copy this to INITIAL_POSITION:",
                  `{ coordinates: [${newPosition.coordinates[0]}, ${newPosition.coordinates[1]}] as [number, number], zoom: ${newPosition.zoom} }`
                );
              }
            }}
          >
            {/* Transparent rectangle to capture mouse events everywhere on the map */}
            <rect
              x="-1000"
              y="-1000"
              width="2000"
              height="2000"
              fill="transparent"
              style={{ cursor: "grab" }}
            />
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies
                  .filter((geo) => geo.properties.name !== "Antarctica")
                  .map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      style={{
                        default: landStyle,
                        hover: landStyle,
                        pressed: landStyle,
                      }}
                    />
                  ))
              }
            </Geographies>

            {/* Lakes layer - same color as ocean */}
            <Geographies geography={lakesUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: lakeStyle,
                      hover: lakeStyle,
                      pressed: lakeStyle,
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Render pulsing dots */}
            {locations.map((location) => (
              <Marker key={location.name} coordinates={location.coordinates}>
                <g transform={`scale(${responsiveScale / position.zoom})`}>
                  {/* Pulsing outer circle */}
                  <circle
                    r={12}
                    fill="#00c4aa"
                    fillOpacity={0.3}
                    className="animate-ping"
                    style={{
                      animationDuration: "2s",
                    }}
                  />
                  {/* Static inner dot */}
                  <circle r={6} fill="#00c4aa" />
                </g>
              </Marker>
            ))}

            {/* Render badges using foreignObject for proper HTML/Tailwind layout */}
            {locations.map((location) => {
              const ping = pings[location.name];
              const signalState = pingToSignalState(ping);
              const pingText =
                ping === null
                  ? "..."
                  : ping < 0
                  ? "ERR"
                  : `${Math.round(ping)}ms`;

              // Calculate badge dimensions - foreignObject will handle the layout
              const estimatedWidth = 200; // Generous width, HTML will size itself
              const badgeHeight = BADGE_HEIGHT;
              const tip = location.tipOffset;

              // The arrow tip is locked at arrowCoordinates, and the badge extends from it.
              // offsetX/offsetY place the badge's 200px row; justify says which way the
              // badge grows inside it; arrow is the triangle from the tip to the badge
              // (its base runs 1px under the badge, so no seam shows between the two).
              let offsetX = 0;
              let offsetY = 0;
              let padTop = 0;
              let justify: "flex-start" | "center" | "flex-end" = "center";
              let arrow: [number, number][] = [];

              switch (location.tipEdge) {
                case "top": {
                  // Arrow tip at top, badge extends downward, centered on the tip
                  offsetY = ARROW_SIZE;
                  offsetX = -estimatedWidth / 2;
                  padTop = 6;
                  const edge = offsetY + padTop; // top edge of the badge
                  arrow = [
                    [tip, edge - ARROW_SIZE],
                    [tip + ARROW_SIZE, edge],
                    [tip + ARROW_SIZE, edge + 1],
                    [tip - ARROW_SIZE, edge + 1],
                    [tip - ARROW_SIZE, edge],
                  ];
                  break;
                }
                case "bottom": {
                  // Arrow tip at bottom, badge extends upward, centered on the tip
                  offsetY = -(badgeHeight + ARROW_SIZE);
                  offsetX = -estimatedWidth / 2;
                  const edge = offsetY + BADGE_BOX_HEIGHT; // bottom edge of the badge
                  arrow = [
                    [tip, edge + ARROW_SIZE],
                    [tip - ARROW_SIZE, edge],
                    [tip - ARROW_SIZE, edge - 1],
                    [tip + ARROW_SIZE, edge - 1],
                    [tip + ARROW_SIZE, edge],
                  ];
                  break;
                }
                case "left": {
                  // Arrow tip at left, badge extends rightward
                  offsetX = ARROW_SIZE;
                  offsetY = -badgeHeight / 2;
                  justify = "flex-start";
                  const edge = offsetX; // left edge of the badge
                  const middle = offsetY + badgeHeight / 2 + tip;
                  arrow = [
                    [edge - ARROW_SIZE, middle],
                    [edge, middle - ARROW_SIZE],
                    [edge + 1, middle - ARROW_SIZE],
                    [edge + 1, middle + ARROW_SIZE],
                    [edge, middle + ARROW_SIZE],
                  ];
                  break;
                }
                case "right": {
                  // Arrow tip at right, badge extends leftward
                  offsetX = -(estimatedWidth + ARROW_SIZE);
                  offsetY = -badgeHeight / 2;
                  justify = "flex-end";
                  const edge = offsetX + estimatedWidth; // right edge of the badge
                  const middle = offsetY + badgeHeight / 2 + tip;
                  arrow = [
                    [edge + ARROW_SIZE, middle],
                    [edge, middle - ARROW_SIZE],
                    [edge - 1, middle - ARROW_SIZE],
                    [edge - 1, middle + ARROW_SIZE],
                    [edge, middle + ARROW_SIZE],
                  ];
                  break;
                }
              }
              const badgeScale = `scale(${responsiveScale / position.zoom})`;
              return (
                <Marker
                  key={`badge-${location.name}`}
                  coordinates={location.arrowCoordinates}
                >
                  {/* Nothing inside this foreignObject may be positioned, transformed
                      or faded (no relative/absolute, transform, opacity or filter):
                      Safari, and so every iPhone browser, draws such HTML at the
                      map's top-left corner instead of on its pin. The badge is laid
                      out with flexbox alone and its arrow is the SVG shape below. */}
                  <foreignObject
                    x={offsetX}
                    y={offsetY}
                    width={estimatedWidth}
                    height={badgeHeight + 12}
                    transform={badgeScale}
                    style={{ overflow: "visible", pointerEvents: "none" }}
                  >
                    <div
                      className="flex"
                      style={{
                        pointerEvents: "none",
                        width: `${estimatedWidth}px`,
                        justifyContent: justify,
                        paddingTop: `${padTop}px`,
                      }}
                    >
                      <div
                        className="flex shrink-0 items-center gap-2 bg-home-map-tag px-[9px] text-[16px]/[24px] whitespace-nowrap text-home-map-tag-ink shadow-home select-none"
                        style={{
                          pointerEvents: "none",
                          height: `${BADGE_BOX_HEIGHT}px`,
                        }}
                      >
                        <span className="font-display font-semibold tracking-[0.01em]">
                          {location.name}
                        </span>
                        <SignalBar
                          state={signalState}
                          pollingBar={pollingBar}
                          pixelSize={2.75}
                        />
                        <span className="font-minecraft font-normal">
                          {pingText}
                        </span>
                      </div>
                    </div>
                  </foreignObject>
                  <polygon
                    points={arrow.map((point) => point.join(",")).join(" ")}
                    transform={badgeScale}
                    style={{ fill: TAG, pointerEvents: "none" }}
                  />
                </Marker>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>
      </div>
      {/* Above the shade behind the title */}
      <SectionEdge shape="c" className="z-10 fill-white" />
    </section>
  );
}
