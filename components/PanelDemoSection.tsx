"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useDemoWindow } from "@/components/home/PanelDemo";
import { Button } from "@/components/ui/button";
import { SectionEdge } from "@/components/ui/section-edge";
import { SectionTitle } from "@/components/ui/section-title";
import { demoUrl } from "@/lib/panelDemo";

// How close the demo has to be to the screen before it starts loading. It is
// a whole app with a live console connection, so visitors who never scroll
// this far should not download it.
const LOAD_MARGIN = "400px 0px";

const linkClass = "text-home-link underline hover:text-home-ink";

export function PanelDemoSection() {
  const {
    canEmbed,
    windowRef,
    frameRef,
    frame,
    wanted,
    want,
    cameFrom,
    goBack,
  } = useDemoWindow();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          want();
          observer.disconnect();
        }
      },
      { rootMargin: LOAD_MARGIN }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [windowRef, want]);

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

  return (
    <section
      ref={sectionRef}
      id="panel"
      className="home-light relative scroll-mt-16 bg-white"
    >
      <div className="home-container pt-[52px] pb-[calc(8vw+48px)] min-[860px]:pt-[50px] min-[860px]:pb-[calc(6.6vw+40px)]">
        <SectionTitle scribble="panel" className="mb-6">
          Try the panel right here
        </SectionTitle>
        <p className="mb-[22px] max-w-[760px]">
          This is the real panel with a real server behind it. The links in the
          next sections open each feature here:{" "}
          <a href="#worlds" className={linkClass}>
            worlds
          </a>
          ,{" "}
          <a href="#programs" className={linkClass}>
            programs
          </a>
          ,{" "}
          <a href="#minecraft" className={linkClass}>
            mods and versions
          </a>
          ,{" "}
          <a href="#tools" className={linkClass}>
            server tools
          </a>{" "}
          and{" "}
          <a href="#everything" className={linkClass}>
            everything else
          </a>
          .
        </p>

        {/* The panel has dozens of tab stops: keyboard users can jump past it */}
        <a
          href="#worlds"
          className="sr-only focus:not-sr-only focus:mb-3 focus:inline-block focus:text-home-link focus:underline"
        >
          Skip the live demo
        </a>

        <div
          ref={windowRef}
          tabIndex={-1}
          role="group"
          aria-label="Live demo"
          className="scroll-mt-[72px] border border-[#C9CDD3] shadow-[0_6px_16px_rgba(21,23,26,0.16)]"
        >
          <div className="relative h-[clamp(460px,calc(100svh_-_170px),760px)] overflow-hidden bg-[#242424]">
            {canEmbed !== false && (
              <p className="absolute inset-0 flex items-center justify-center text-white/75">
                Loading the live demo...
              </p>
            )}
            {canEmbed && wanted && (
              // No allow-top-navigation: the demo is shared by everyone who
              // tries it, and nothing inside it should be able to send the
              // visitor's whole tab somewhere else.
              // Pointer lock is for looking around in World Map and Amulet,
              // the clipboard for pasting in VS Code and HeidiSQL (VS Code
              // runs on its own address inside the demo, hence the *).
              <iframe
                key={frame.visit}
                ref={frameRef}
                src={frame.src}
                title="Foxomy panel live demo"
                allow="clipboard-read *; clipboard-write *; fullscreen *"
                sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-pointer-lock allow-popups allow-popups-to-escape-sandbox"
                className="absolute inset-0 block h-full w-full border-0"
              />
            )}
            {/* Where the demo cannot be embedded, a picture of it */}
            {canEmbed === false && (
              <>
                <Image
                  src="/imgs/home/panel-ampere.webp"
                  alt="The panel, with a list of servers"
                  width={1600}
                  height={900}
                  className="absolute inset-0 h-full w-full object-cover object-left-top"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-5 gap-y-3 bg-home-deep/95 px-5 py-3.5 text-white">
                  <p>The live demo runs inside this page on foxomy.com.</p>
                  <Button asChild variant="teal" size="compact">
                    <a
                      href={demoUrl({ path: "/" })}
                      target="_blank"
                      rel="noopener"
                    >
                      Open it in a new tab
                    </a>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* After a link further down opened something up here */}
        {cameFrom && (
          <p className="mt-3">
            <button
              type="button"
              onClick={goBack}
              className={`cursor-pointer ${linkClass}`}
            >
              Back to {cameFrom.name}
            </button>
          </p>
        )}
      </div>
      <SectionEdge shape="d" className="fill-home-page" />
    </section>
  );
}
