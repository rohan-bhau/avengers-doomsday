"use client";

import { forwardRef, useEffect, useRef } from "react";
import { FRAME_SEQUENCES } from "@/data/doomsdayData";
import { scrollRig } from "@/lib/scrollRig";
import { ScrollFrameCanvas } from "@/components/ui/ScrollFrameCanvas";

export const HeroSection = forwardRef<HTMLElement>(
  function HeroSection(_props, ref): React.ReactElement {
    const stageRef = useRef<HTMLDivElement>(null);
    const titleWrapRef = useRef<HTMLDivElement>(null);
    const ruleRef = useRef<HTMLSpanElement>(null);
    const quoteRef = useRef<HTMLParagraphElement>(null);
    const cueRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      let rafId = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

      const tick = (): void => {
        const p = scrollRig.heroProgress;

        if (stageRef.current && !reduced.matches) {
          const zoom = 1.03 + p * 0.16;
          const tiltY = scrollRig.pointerX * -1.8;
          const tiltX = scrollRig.pointerY * 1.1;
          const shiftX = scrollRig.pointerX * -12;
          const shiftY = scrollRig.pointerY * -6 - p * 16;
          stageRef.current.style.transform = `perspective(1200px) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${zoom.toFixed(4)})`;
        }

        if (titleWrapRef.current) {
          const enter = Math.min(1, Math.max(0, (p - 0.14) / 0.24));
          const exit = 1 - Math.min(1, Math.max(0, (p - 0.78) / 0.2));
          const alpha = enter * exit;
          const lift = reduced.matches ? 0 : (1 - enter) * 32 - Math.max(0, p - 0.78) * 50;
          const tracking = reduced.matches ? 0.05 : 0.14 - enter * 0.09;
          titleWrapRef.current.style.opacity = alpha.toFixed(3);
          titleWrapRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
          titleWrapRef.current.style.letterSpacing = `${tracking.toFixed(3)}em`;
        }

        if (ruleRef.current) {
          const grow = Math.min(1, Math.max(0, (p - 0.22) / 0.25));
          const exit = 1 - Math.min(1, Math.max(0, (p - 0.78) / 0.18));
          ruleRef.current.style.transform = `scaleX(${(grow * exit).toFixed(3)})`;
        }

        if (quoteRef.current) {
          const qEnter = Math.min(1, Math.max(0, (p - 0.3) / 0.24));
          const qExit = 1 - Math.min(1, Math.max(0, (p - 0.78) / 0.18));
          quoteRef.current.style.opacity = (qEnter * qExit).toFixed(3);
          quoteRef.current.style.transform = `translate3d(0, ${((1 - qEnter) * 14).toFixed(1)}px, 0)`;
        }

        if (cueRef.current) {
          cueRef.current.style.opacity = Math.max(0, 1 - p * 4.5).toFixed(3);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, []);

    return (
      <section
        ref={ref}
        id="overview"
        aria-label="Victor von Doom Walk Hero"
        className="relative z-[5] h-[360vh]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030507]">
          <div className="living-cinema-breath absolute inset-0 h-full w-full">
            <div
              ref={stageRef}
              className="absolute inset-[-3%] h-[106%] w-[106%] will-change-transform"
            >
              <ScrollFrameCanvas
                sequenceDir={FRAME_SEQUENCES.doomHero.dir}
                frameCount={FRAME_SEQUENCES.doomHero.frames}
                getProgress={() => scrollRig.heroProgress}
                eager
                maxFps={24}
                ariaLabel="Doctor Doom striding forward down the Latverian cathedral"
              />
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,5,7,0.72) 0%, rgba(3,5,7,0.08) 26%, rgba(3,5,7,0.12) 64%, rgba(3,5,7,0.95) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-16 sm:bottom-20 z-20 flex flex-col items-center px-6 text-center select-none">
            <div
              ref={titleWrapRef}
              style={{ opacity: 0 }}
              className="will-change-transform"
            >
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.44em] uppercase text-[#34d399]">
                LATVERIA · THE SOVEREIGN RETURNS
              </p>
              <h1 className="mt-2 font-display text-6xl sm:text-8xl lg:text-[7.8rem] font-extrabold uppercase leading-[0.82] metallic-title drop-shadow-[0_14px_45px_rgba(0,0,0,0.94)]">
                VICTOR VON DOOM
              </h1>
            </div>

            <span
              ref={ruleRef}
              style={{ transform: "scaleX(0)" }}
              className="mt-4 h-[1px] w-48 sm:w-64 origin-center bg-gradient-to-r from-transparent via-[#34d399] to-transparent will-change-transform"
              aria-hidden="true"
            />

            <p
              ref={quoteRef}
              style={{ opacity: 0 }}
              className="mt-3.5 max-w-lg font-sovereign text-xs sm:text-sm uppercase tracking-[0.22em] text-[#e2ecf2]/88 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] will-change-transform"
            >
              When every universe fractures, only one iron will remains.
            </p>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex items-end justify-between px-5 sm:px-10 lg:px-14">
            <p className="font-mono text-[10px] tracking-[0.28em] sm:tracking-[0.34em] uppercase text-white/55">
              <span className="hidden sm:inline">PHASE VI · MARVEL STUDIOS</span>
              <span className="sm:hidden">PHASE VI</span>
            </p>
            <div ref={cueRef} className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-[#34d399]/90">
                SCROLL
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-r from-[#34d399] to-transparent" />
            </div>
          </div>
        </div>
      </section>
    );
  }
);
