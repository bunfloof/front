"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { Button } from "@/components/ui/button";

const SLIDE_DURATION = 6000; // ms each slide stays up while rotating

interface Slide {
  /** Short label on the tab under the text. */
  tab: string;
  title: string;
  line: string;
  cta: { label: string; href: string };
  /** The picture fills its frame; "top-left" keeps that corner when it is cropped. */
  picture: { src: string; alt: string; anchor?: "top-left" };
}

const slides: Slide[] = [
  {
    tab: "Tutorials",
    title: "New tutorial videos from the team",
    line: "Now on our YouTube channel.",
    cta: {
      label: "Watch on YouTube",
      href: "https://www.youtube.com/@foxomy/videos",
    },
    picture: {
      src: "/imgs/blogs/new-tutorial-videos/newyoutubetutorials.jpg",
      alt: "New YouTube tutorials",
    },
  },
  // Research is hidden for now: uncomment to bring the slide back.
  // {
  //   tab: "Research",
  //   title: "Backup system for Minecraft servers",
  //   line: "A deep dive into our distributed backup architecture.",
  //   cta: { label: "Read the paper", href: "/research/bero?mode=light" },
  //   picture: {
  //     src: "/Bero.jpg",
  //     alt: "Bero Backup: deduplicated, lock free, secure",
  //   },
  // },
  {
    tab: "New panel",
    title: "Introducing our new panel",
    line: "Built by developers, for developers.",
    cta: { label: "Try the live demo", href: "#panel" },
    picture: {
      src: "/splitservers.png",
      alt: "The Foxomy panel showing four servers inside one project",
      anchor: "top-left",
    },
  },
  {
    tab: "Minecraft",
    title: "Minecraft server hosting",
    line: "Powered by the fastest rated processors in single threading.",
    cta: { label: "View plans", href: "#plans" },
    picture: {
      src: "/Minecraftwindow.png",
      alt: "Minecraft running on a Foxomy server",
    },
  },
];

/**
 * auto: rotating. paused: stopped part-way through a slide by the Pause button.
 * manual: the visitor picked a slide with a tab or an arrow, so rotation is off.
 */
type Mode = "auto" | "paused" | "manual";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
}

const slideLayer =
  "col-start-1 row-start-1 transition-[opacity,visibility] duration-[360ms] motion-reduce:transition-none";

const controlButton =
  "home-cut-control h-[30px] shrink-0 cursor-pointer bg-white/[.14] text-white hover:bg-white/[.22]";

export function HeroSection() {
  const [index, setIndex] = useState(0);
  // null until the visitor touches a control; then their choice wins.
  const [chosenMode, setChosenMode] = useState<Mode | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const mode: Mode = chosenMode ?? (reducedMotion ? "manual" : "auto");

  // Share of the current slide's time that has passed, 0 to 1.
  const progress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (mode !== "auto") return;
    const next = progress.get() + delta / SLIDE_DURATION;
    if (next < 1) {
      progress.set(next);
    } else {
      progress.set(0);
      setIndex((current) => (current + 1) % slides.length);
    }
  });

  const show = (target: number) => {
    setIndex((target + slides.length) % slides.length);
    setChosenMode("manual");
  };

  const toggle = () => {
    if (mode === "auto") {
      setChosenMode("paused");
    } else {
      // From a pause, carry on where the line stopped. From a manual pick,
      // give the slide on screen its full time.
      if (mode === "manual") progress.set(0);
      setChosenMode("auto");
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What's new"
      className="relative z-[1] pt-16"
    >
      {/* The band's background: it reaches 12px below the band, under the
          hanging picture, and ends in an uneven edge. */}
      <div
        aria-hidden
        className="home-edge-hero absolute inset-x-0 top-0 -bottom-3 -z-10 bg-home-deep"
      />
      <div className="mx-auto w-full max-w-[1280px] px-5">
        <div className="grid grid-cols-1 items-start gap-y-6 pt-1.5 min-[1200px]:grid-cols-[minmax(0,1fr)_620px] min-[1200px]:gap-x-11">
          <div>
            <div
              className="mt-[26px] grid min-[1200px]:min-h-[178px]"
              aria-live={mode === "auto" ? "off" : "polite"}
            >
              {slides.map((slide, i) => (
                <div
                  key={slide.tab}
                  inert={i !== index}
                  className={`${slideLayer} ${
                    i === index ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <h1 className="text-balance font-display text-[30px]/[1.12] font-extralight tracking-[-0.01em] text-white sm:text-[38px]/[1.12]">
                    {slide.title}
                  </h1>
                  <p className="mt-2 text-[15px]">{slide.line}</p>
                  <p className="mt-4">
                    <Button variant="teal" size="compact" asChild>
                      {slide.cta.href.startsWith("http") ? (
                        <a
                          href={slide.cta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {slide.cta.label}
                        </a>
                      ) : (
                        <Link href={slide.cta.href}>{slide.cta.label}</Link>
                      )}
                    </Button>
                  </p>
                </div>
              ))}
            </div>

            {/* On narrow screens the tabs take a full row, buttons wrap below */}
            <div className="mt-4 flex flex-wrap items-start gap-2">
              <div className="flex min-w-0 basis-full gap-1.5 min-[480px]:mr-2 min-[480px]:flex-1 min-[480px]:basis-0">
                {slides.map((slide, i) => (
                  <button
                    key={slide.tab}
                    type="button"
                    onClick={() => show(i)}
                    aria-current={i === index ? "true" : undefined}
                    className={`relative min-w-0 flex-1 cursor-pointer border-t-2 border-white/[.16] pt-2 text-left text-[12px]/[1.3] ${
                      i === index ? "text-white" : "text-[#8D939B]"
                    }`}
                  >
                    {i === index && (
                      <motion.span
                        aria-hidden
                        className="absolute -top-0.5 left-0 h-0.5 w-full origin-left bg-home-teal"
                        style={{ scaleX: mode === "manual" ? 1 : progress }}
                      />
                    )}
                    {slide.tab}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => show(index - 1)}
                aria-label="Previous slide"
                className={`${controlButton} w-[30px] text-[13px]/[1]`}
              >
                &lsaquo;
              </button>
              <button
                type="button"
                onClick={() => show(index + 1)}
                aria-label="Next slide"
                className={`${controlButton} w-[30px] text-[13px]/[1]`}
              >
                &rsaquo;
              </button>
              <button
                type="button"
                onClick={toggle}
                className={`${controlButton} px-2.5 text-[12px]/[1]`}
              >
                {mode === "auto" ? "Pause" : "Play"}
              </button>
            </div>
          </div>

          {/* Hangs 30px below the band, over the top of the services section */}
          <div className="relative z-10 -mb-[30px] grid drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)]">
            {slides.map((slide, i) => (
              <div
                key={slide.tab}
                aria-hidden={i !== index}
                className={`${slideLayer} ${
                  i === index ? "visible opacity-100" : "invisible opacity-0"
                } aspect-[620/320] w-full min-[1200px]:aspect-auto min-[1200px]:h-80`}
              >
                <Image
                  src={slide.picture.src}
                  alt={slide.picture.alt}
                  width={1400}
                  height={800}
                  priority={i === 0}
                  className={`block h-full w-full object-cover ${
                    slide.picture.anchor === "top-left" ? "object-left-top" : ""
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
