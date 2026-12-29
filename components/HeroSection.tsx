"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionEdge } from "@/components/ui/section-edge";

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
      src: "/imgs/home/slide-video.webp",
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
      src: "/imgs/home/panel-ampere.webp",
      alt: "The Foxomy panel showing two running servers",
      anchor: "top-left",
    },
  },
  {
    tab: "Minecraft",
    title: "Minecraft server hosting",
    line: "Powered by the fastest rated processors in single threading.",
    cta: { label: "View plans", href: "#plans" },
    picture: {
      src: "/imgs/home/slide-minecraft.webp",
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
  "home-cut-control flex h-10 shrink-0 cursor-pointer items-center justify-center bg-white/[.14] text-white hover:bg-white/[.22]";

/** Chevron on the previous and next buttons. */
function Arrow({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <path d={d} />
    </svg>
  );
}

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
      className="home-soil relative z-[2] pt-[84px] pb-[calc(5vw+14px)]"
    >
      <SectionEdge shape="a" className="fill-home-page" />
      <div className="home-container relative grid grid-cols-1 items-start gap-x-12 gap-y-[26px] min-[1100px]:grid-cols-[minmax(0,1fr)_620px]">
        <div className="pt-[34px]">
          <div className="grid" aria-live={mode === "auto" ? "off" : "polite"}>
            {slides.map((slide, i) => {
              // One h1 for the page; the other slides are headings below it.
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div
                  key={slide.tab}
                  inert={i !== index}
                  className={`${slideLayer} ${
                    i === index ? "visible opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <Title className="font-display text-[clamp(30px,3vw,42px)]/[1.12] font-extralight tracking-[-0.01em] text-balance text-white">
                    {slide.title}
                  </Title>
                  <p className="mt-2.5 text-[15px]">{slide.line}</p>
                  <p className="mt-5">
                    <Button variant="teal" size="home" asChild>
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
              );
            })}
          </div>

          {/* On narrow screens the tabs take a full row, buttons wrap below */}
          <div className="mt-[34px] flex flex-wrap items-start gap-2">
            <div className="flex flex-[1_1_300px] gap-1.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.tab}
                  type="button"
                  onClick={() => show(i)}
                  aria-current={i === index ? "true" : undefined}
                  className={`min-w-0 flex-1 cursor-pointer text-left text-[13px]/[40px] ${
                    i === index ? "text-white" : "text-[#A3A9B1]"
                  }`}
                >
                  <span aria-hidden className="block h-0.5 bg-white/[.18]">
                    {i === index && (
                      <motion.span
                        className="block h-full origin-left bg-home-teal"
                        style={{ scaleX: mode === "manual" ? 1 : progress }}
                      />
                    )}
                  </span>
                  {slide.tab}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => show(index - 1)}
                aria-label="Previous slide"
                className={`${controlButton} w-10`}
              >
                <Arrow d="M11 3 5 9l6 6" />
              </button>
              <button
                type="button"
                onClick={() => show(index + 1)}
                aria-label="Next slide"
                className={`${controlButton} w-10`}
              >
                <Arrow d="m7 3 6 6-6 6" />
              </button>
              <button
                type="button"
                onClick={toggle}
                className={`${controlButton} w-[68px] text-[13px]`}
              >
                {mode === "auto" ? "Pause" : "Play"}
              </button>
            </div>
          </div>
        </div>

        {/* Hangs below the band, over the top of the services section */}
        <div className="relative mx-2 -mb-[34px] grid drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)] min-[1100px]:mx-0 min-[1100px]:-mb-[86px]">
          {slides.map((slide, i) => (
            <Image
              key={slide.tab}
              src={slide.picture.src}
              alt={slide.picture.alt}
              aria-hidden={i !== index}
              width={1280}
              height={720}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={`${slideLayer} ${
                i === index ? "visible opacity-100" : "invisible opacity-0"
              } block aspect-[640/340] w-full object-cover ${
                slide.picture.anchor === "top-left" ? "object-left-top" : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
