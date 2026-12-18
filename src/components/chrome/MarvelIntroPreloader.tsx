"use client";

import { useEffect, useRef, useState } from "react";
import { MarvelStudiosLogo } from "@/components/ui/MarvelStudiosLogo";

interface MarvelIntroPreloaderProps {
  onComplete: () => void;
}

const COMIC_FLIP_FRAMES = [
  "/frames/doom-throne/f_022.webp",
  "/frames/thor-fray/f_018.webp",
  "/frames/cyclops/f_028.webp",
  "/frames/doom-eyes/f_016.webp",
  "/frames/wakanda-f4/f_024.webp",
  "/frames/doom-sorcery/f_012.webp",
  "/frames/assemble/f_034.webp",
  "/frames/doom-legion/f_030.webp",
];

type IntroPhase = "signal" | "flipbook" | "logo" | "threat" | "exit" | "done";

export function MarvelIntroPreloader({
  onComplete,
}: MarvelIntroPreloaderProps): React.ReactElement | null {
  const [phase, setPhase] = useState<IntroPhase>("signal");
  const [frameIndex, setFrameIndex] = useState(0);
  const doneRef = useRef(false);

  const finish = (): void => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase("exit");
    window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 550);
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      doneRef.current = true;
      setPhase("done");
      onComplete();
      return;
    }

    let flipInterval = 0;

    const t1 = window.setTimeout(() => {
      setPhase("flipbook");
      flipInterval = window.setInterval(() => {
        setFrameIndex((prev) => (prev + 1) % COMIC_FLIP_FRAMES.length);
      }, 105);
    }, 560);

    const t2 = window.setTimeout(() => {
      window.clearInterval(flipInterval);
      setPhase("logo");
    }, 1500);

    const t3 = window.setTimeout(() => {
      setPhase("threat");
    }, 2580);

    const t4 = window.setTimeout(() => {
      finish();
    }, 3220);

    return () => {
      window.clearInterval(flipInterval);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;

  const currentSrc = COMIC_FLIP_FRAMES[frameIndex];
  const nextSrc = COMIC_FLIP_FRAMES[(frameIndex + 1) % COMIC_FLIP_FRAMES.length];
  const isCrimson = phase === "flipbook" || phase === "logo";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030507] transition-all duration-500 ${
        phase === "exit"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isCrimson ? 1 : 0,
          background:
            "radial-gradient(ellipse 80% 65% at 50% 50%, rgba(145, 16, 26, 0.58) 0%, rgba(42, 4, 8, 0.88) 54%, rgba(4, 2, 3, 0.99) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isCrimson ? 0 : 1,
          background:
            "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(16, 185, 129, 0.14) 0%, rgba(3, 5, 7, 0.98) 74%)",
        }}
        aria-hidden="true"
      />

      <div className="film-grain pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      {phase === "signal" && (
        <div className="intro-logo-zoom relative z-10 px-6 text-center select-none">
          <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[0.14em] text-[#6ee7b7] drop-shadow-[0_0_32px_rgba(52,211,153,0.55)]">
            REALITY IS UNRAVELING
          </p>
        </div>
      )}

      {phase === "flipbook" && (
        <div
          className="relative h-[58vh] w-[86vw] max-w-4xl"
          style={{ perspective: "1200px" }}
        >
          <div className="absolute inset-0 overflow-hidden border border-amber-400/25 shadow-[0_32px_90px_rgba(0,0,0,0.92)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={nextSrc}
              alt=""
              className="h-full w-full object-cover scale-105 sepia-[0.9] saturate-[2.6] hue-rotate-[-10deg] contrast-125 brightness-95"
            />
            <div className="comic-halftone absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120305] via-transparent to-[#120305]/70" />
          </div>

          <div
            key={frameIndex}
            className="comic-flip-sheet absolute inset-0 origin-top overflow-hidden border border-amber-300/35"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSrc}
              alt=""
              className="h-full w-full object-cover scale-105 sepia-[0.88] saturate-[2.8] hue-rotate-[-14deg] contrast-125"
            />
            <div className="comic-halftone absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-amber-200/15 via-transparent to-[#0d0204]/85" />
          </div>
        </div>
      )}

      {phase === "logo" && (
        <div className="intro-logo-zoom relative z-10 flex flex-col items-center px-6 text-center select-none">
          <div className="relative overflow-hidden px-3 py-2 shadow-[0_24px_70px_rgba(0,0,0,0.92)]">
            <MarvelStudiosLogo variant="intro" />
            <span className="specular-sweep-bar pointer-events-none absolute inset-y-0 -left-1/3 w-1/3" />
          </div>
        </div>
      )}

      {(phase === "threat" || phase === "exit") && (
        <div className="intro-logo-zoom relative z-10 px-6 text-center select-none">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.44em] uppercase text-[#34d399]">
            THE MULTIVERSE COLLIDES
          </p>
          <p className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-[0.12em] text-[#a7f3d0] drop-shadow-[0_0_40px_rgba(16,185,129,0.65)]">
            A NEW THREAT
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-7 right-7 z-20 font-mono text-[10px] tracking-[0.32em] uppercase text-white/45 transition-colors hover:text-white cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
