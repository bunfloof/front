"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A short clip without sound that plays over a picture for as long as it is on
 * screen. Goes in the same "relative" box, right after the picture, which
 * should be the clip's first frame: it is what people see until the clip
 * plays. It plays for visitors who asked for reduced motion too: many
 * people switch animations off for speed, and the clip is small and silent.
 *
 * Nothing is downloaded before the clip is about to come on screen.
 */
export function LoopingClip({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let near = false;

    const update = () => {
      // Refused, or stopped again while it was loading: the picture stays.
      if (near) video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);
    // "visibilitychange" because iPhones stop the clip when the visitor goes to
    // another app or tab. The others for browsers that refuse to start a clip
    // by themselves (a phone saving battery, a setting against autoplay): they
    // do allow it once the visitor clicks, taps or presses a key.
    const events = ["visibilitychange", "click", "touchend", "keydown"];
    events.forEach((name) => document.addEventListener(name, update));
    return () => {
      observer.disconnect();
      events.forEach((name) => document.removeEventListener(name, update));
    };
  }, []);

  return (
    // Phones only let a clip start by itself with "muted" and "playsInline".
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setStarted(true)}
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        !started && "opacity-0",
        className
      )}
    />
  );
}
