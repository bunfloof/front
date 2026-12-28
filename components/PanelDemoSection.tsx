"use client";

import {
  type MouseEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";

const DEMO_ORIGIN = "https://demo.foxomy.com";

// The one server in the demo. The "things to try" links open its pages, so
// they depend on this ID: change it here if the demo server is recreated.
const DEMO_SERVER = "/server/a7f974e7";

// The demo's own Content-Security-Policy header (frame-ancestors) names the
// pages that may embed it. Keep this list the same as that header. On any
// other address a browser refuses to draw the frame, so the section offers
// the demo in a new tab there instead.
// Addresses that header allows for development go in
// NEXT_PUBLIC_DEMO_EMBED_ORIGINS in .env.development.local (not committed),
// comma-separated and written the way the header has them, for example
// http://203.0.113.5:3407. `next build` does not read that file, so they
// stay out of the published site.
const EMBED_ORIGINS = [
  "https://foxomy.com",
  "https://www.foxomy.com",
  ...(process.env.NEXT_PUBLIC_DEMO_EMBED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

// How close the demo has to be to the screen before it starts loading. It is
// a whole app with a live console connection, so visitors who never scroll
// this far should not download it.
const LOAD_MARGIN = "400px 0px";

// The panel's themes, under the ids the panel itself uses for them. The panel
// keeps its theme in its own browser storage, which this site cannot reach,
// so a theme is asked for: in the demo's address on a load (?theme=<id>),
// and by message once the demo is running (see below).
// The demo only takes the ids on its own list (THEMES in its
// panel-demo-embed.js) and ignores any other, so a theme added here has to be
// added there too.
const themes = [
  { label: "Ampere", id: "ampere" },
  { label: "Arix", id: "arix" },
  { label: "Bruin", id: "old-school" },
  { label: "Next", id: "foxomy" },
  { label: "Nightcraft", id: "nightcraft-pro" },
];
// The theme the demo opens in: the first one on the list.
const DEFAULT_THEME = themes[0].id;

// Labels match the demo's own menus.
// The icons are Silk icons by Mark James (public/icons/silk,
// 16px, the set the demo's own Bruin theme uses). They are free to use under
// Creative Commons Attribution 2.5, which asks for a credit link: that link
// is in HomeFooter, and has to stay for as long as these icons are used.
const thingsToTry = [
  {
    label: "Split servers",
    icon: "arrow_divide",
    path: "/account/split-servers",
    text: "Split server resources across multiple servers from one plan.",
  },
  {
    label: "Modpacks",
    icon: "package",
    path: `${DEMO_SERVER}/modpacks`,
    text: "Install modpacks from Modrinth, CurseForge and Feed The Beast, directly in the panel.",
  },
  {
    label: "Versions",
    icon: "tag_blue",
    path: `${DEMO_SERVER}/versions`,
    text: "Paper, Velocity, Purpur, Forge, NeoForge and Fabric in a few clicks.",
  },
  {
    label: "Backups",
    icon: "disk_multiple",
    path: `${DEMO_SERVER}/backups`,
    text: "30 backup slots at no extra cost with automatic schedules.",
  },
  {
    label: "Worlds",
    icon: "world",
    path: `${DEMO_SERVER}/worlds`,
    text: "Upload, create and switch between worlds without digging through files.",
  },
  {
    label: "Schedules",
    icon: "clock",
    path: `${DEMO_SERVER}/schedules`,
    text: "Run commands, backups and more on a timer, or in reaction to an event.",
  },
  {
    label: "Subusers",
    icon: "group",
    path: `${DEMO_SERVER}/subusers`,
    text: "Share a server with friends or staff, with only the permissions you choose.",
  },
  {
    label: "Databases",
    icon: "database",
    path: `${DEMO_SERVER}/databases`,
    text: "Create a database and get the address, user and password to connect with.",
  },
];

const demoUrl = (path: string, theme: string) =>
  `${DEMO_ORIGIN}${path}?theme=${theme}`;

// The links around the frame do not reload the demo. They send it a message
// (window.postMessage), and the demo changes page or theme in place:
//   to the demo:   { source: "foxomy-home", id, type: "navigate", path }
//                  { source: "foxomy-home", id, type: "theme", theme }
//   from the demo: { source: "foxomy-demo", type: "ready" } once it can take
//                  requests, and { source: "foxomy-demo", type: "done", id }
//                  after carrying one out
// A demo that has not said "ready", or does not confirm a request within
// CONFIRM_MS, gets its frame reloaded on the wanted page and theme instead,
// so the links work whatever version of the demo is running.
type DemoRequest =
  | { type: "navigate"; path: string }
  | { type: "theme"; theme: string };
const CONFIRM_MS = 1000;

// The page's address is only known in the browser: null while prerendering.
const subscribeToNothing = () => () => {};
const canEmbedHere = () => EMBED_ORIGINS.includes(window.location.origin);
const unknownOnServer = () => null;

const linkClass = "text-home-link underline hover:text-home-ink";

export function PanelDemoSection() {
  const canEmbed = useSyncExternalStore<boolean | null>(
    subscribeToNothing,
    canEmbedHere,
    unknownOnServer
  );
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  // What the frame loads. It only changes when the demo has to be reloaded;
  // each reload gets a new frame (visit), so it starts clean.
  const [frame, setFrame] = useState({
    src: demoUrl("/", DEFAULT_THEME),
    visit: 0,
  });
  // The conversation with the demo: where it was last sent, and the requests
  // it has not confirmed yet (request id to the timer that gives up on it).
  const demo = useRef({
    ready: false,
    path: "/",
    theme: DEFAULT_THEME,
    lastId: 0,
    waiting: new Map<number, number>(),
  });

  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: LOAD_MARGIN }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Arriving at foxomy.com/#panel, which is where the share link
  // foxomy.com/demo sends people. The browser jumps here as soon as the
  // section exists, but the page above is still settling: the live numbers in
  // the stats row arrive late and can add a line on a phone. Chrome holds its
  // place through that; Safari does not, and the section ends up a line too
  // low. So put it back each time the page's height changes, for as long as
  // the visitor has not scrolled away.
  //
  // "Scrolled away" is read from the page's own scroll event, not from wheel
  // or touch input: most of the screen is the demo window, and input over an
  // embedded page never reaches this one.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.location.hash !== "#panel") return;

    // Where the section's top sits when it is in place (its scroll-mt-16).
    const home = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    const inPlace = () =>
      Math.abs(section.getBoundingClientRect().top - home) <= 2;

    const observer = new ResizeObserver(() => {
      if (!inPlace()) {
        section.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
    const stop = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // A scroll that leaves the section out of place is the visitor's own; one
    // that leaves it in place is the correction above, or the browser's.
    const onScroll = () => {
      if (!inPlace()) stop();
    };

    observer.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return stop;
  }, []);

  useEffect(() => {
    const state = demo.current;
    const onMessage = (event: MessageEvent) => {
      const fromDemo =
        event.origin === DEMO_ORIGIN &&
        event.source === frameRef.current?.contentWindow &&
        event.data?.source === "foxomy-demo";
      if (!fromDemo) return;
      if (event.data.type === "ready") state.ready = true;
      if (event.data.type === "done") {
        window.clearTimeout(state.waiting.get(event.data.id));
        state.waiting.delete(event.data.id);
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      state.waiting.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const reload = () => {
    const state = demo.current;
    state.ready = false;
    state.waiting.forEach((timer) => window.clearTimeout(timer));
    state.waiting.clear();
    setFrame((f) => ({
      src: demoUrl(state.path, state.theme),
      visit: f.visit + 1,
    }));
  };

  const ask = (request: DemoRequest) => {
    const state = demo.current;
    const target = frameRef.current?.contentWindow;
    if (!state.ready || !target) return reload();
    const id = ++state.lastId;
    target.postMessage({ source: "foxomy-home", id, ...request }, DEMO_ORIGIN);
    state.waiting.set(
      id,
      window.setTimeout(() => {
        state.waiting.delete(id);
        reload();
      }, CONFIRM_MS)
    );
  };

  const live = canEmbed === true && near;

  // The links around the demo are real links to the demo, so where it cannot
  // be embedded, or with a modifier key held, they open it in a new tab.
  // Otherwise the click is turned into a request to the demo in the frame.
  const inFrame = (event: MouseEvent<HTMLAnchorElement>) => {
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!canEmbed || newTab) return false;
    event.preventDefault();
    setNear(true);
    return true;
  };

  const changeTheme =
    (theme: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (!inFrame(event)) return;
      demo.current.theme = theme;
      ask({ type: "theme", theme });
    };

  const jumpTo = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!inFrame(event)) return;
    demo.current.path = path;
    ask({ type: "navigate", path });
    // The links sit under the demo: bring its top back below the navbar.
    windowRef.current?.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="panel"
      className="home-light home-edge-panel relative -mt-4 scroll-mt-16 bg-[#F1F2F4] pt-3.5"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-11 pb-[62px]">
        <SectionTitle scribble="panel">Try the panel right here</SectionTitle>
        <p className="mb-6">
          This is the real panel with a real server behind it.{" "}
          <span className="inline-block">
            Change theme:{" "}
            {themes.map((theme, i) => (
              <span key={theme.id}>
                {i > 0 && ", "}
                <a
                  href={demoUrl("/", theme.id)}
                  target="_blank"
                  rel="noopener"
                  onClick={changeTheme(theme.id)}
                  className={linkClass}
                >
                  {theme.label}
                </a>
              </span>
            ))}
          </span>
        </p>

        {/* The panel has dozens of tab stops: keyboard users can jump past it */}
        <a
          href="#panel-try"
          className="sr-only focus:not-sr-only focus:mb-3 focus:inline-block focus:text-home-link focus:underline"
        >
          Skip the live demo
        </a>

        <div
          ref={windowRef}
          className="scroll-mt-[72px] bg-home-deep [box-shadow:var(--home-drop)]"
        >
          <div className="relative h-[clamp(460px,calc(100svh_-_170px),760px)] bg-[#242424]">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-white/75">
              {canEmbed === false ? (
                <>
                  <p className="max-w-[420px]">
                    The demo only shows up inside the page on foxomy.com. From
                    this address it opens in a new tab.
                  </p>
                  <Button asChild variant="teal" size="compact">
                    <a
                      href={demoUrl("/", DEFAULT_THEME)}
                      target="_blank"
                      rel="noopener"
                    >
                      Open the live demo
                    </a>
                  </Button>
                </>
              ) : (
                <p>Loading the live demo...</p>
              )}
            </div>
            {live && (
              // No allow-top-navigation: the demo is shared by everyone who
              // tries it, and nothing inside it should be able to send the
              // visitor's whole tab somewhere else.
              <iframe
                key={frame.visit}
                ref={frameRef}
                src={frame.src}
                title="Foxomy panel live demo"
                allow="clipboard-write; fullscreen"
                sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox"
                className="absolute inset-0 block h-full w-full border-0"
              />
            )}
          </div>
        </div>

        <div
          id="panel-try"
          tabIndex={-1}
          className="mt-5 scroll-mt-20 outline-none"
        >
          <h3 className="mb-2 text-[12px] text-home-muted">
            Some things to try in the demo:
          </h3>
          <ul className="grid grid-cols-1 gap-x-9 gap-y-4 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-4">
            {thingsToTry.map((thing) => (
              <li key={thing.label}>
                <a
                  href={demoUrl(thing.path, DEFAULT_THEME)}
                  target="_blank"
                  rel="noopener"
                  onClick={jumpTo(thing.path)}
                  className={`flex w-fit items-center gap-1.5 font-display text-[15px]/[1.3] font-semibold ${linkClass}`}
                >
                  {/* Decorative: the label beside it names the feature */}
                  <Image
                    src={`/icons/silk/${thing.icon}.png`}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 shrink-0"
                  />
                  {thing.label}
                </a>
                <span className="text-[13px]">{thing.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
