"use client";

import { useEffect, useRef } from "react";

interface SmartClipVideoProps {
  src: string;
  poster: string;
  className?: string;
  eager?: boolean;
  isPausedGlobally?: boolean;
  ariaLabel: string;
}

export function SmartClipVideo({
  src,
  poster,
  className = "",
  eager = false,
  isPausedGlobally = false,
  ariaLabel,
}: SmartClipVideoProps): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = eager;

    const syncPlayback = (): void => {
      if (reducedMotion.matches || isPausedGlobally || !inView) {
        video.pause();
        return;
      }
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore autoplay interruption when tab is backgrounded
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "220px 0px" }
    );

    observer.observe(video);
    const onMotionChange = (): void => syncPlayback();
    reducedMotion.addEventListener("change", onMotionChange);
    syncPlayback();

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [eager, isPausedGlobally]);

  // Spread newly standardized loading attribute on HTMLVideoElement without dropping strict typing
  const lazyAttr = eager ? {} : ({ loading: "lazy" } as Record<string, string>);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      width={1280}
      height={544}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      aria-label={ariaLabel}
      className={`object-cover scale-[1.03] ${className}`}
      {...lazyAttr}
    />
  );
}
