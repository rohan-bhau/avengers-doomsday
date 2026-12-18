"use client";

import { forwardRef, useEffect, useRef } from "react";
import { CURTAIN_SCENES } from "@/data/doomsdayData";
import { scrollRig } from "@/lib/scrollRig";
import { ScrollFrameCanvas } from "@/components/ui/ScrollFrameCanvas";
import { EarthShattersCanvas } from "@/components/ui/EarthShattersCanvas";

export const CurtainWipeSection = forwardRef<HTMLElement>(
  function CurtainWipeSection(_props, ref): React.ReactElement {
    const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
    const captionRefs = useRef<Array<HTMLDivElement | null>>([]);
    const ruleRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const localProgressRef = useRef<number[]>(CURTAIN_SCENES.map(() => 0));

    useEffect(() => {
      let rafId = 0;
      const total = CURTAIN_SCENES.length;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

      const tick = (): void => {
        const p = scrollRig.curtainProgress;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.03, p)})`;
        }

        const slice = 1 / total;
        for (let i = 0; i < total; i += 1) {
          const segStart = i * slice;
          const local = Math.max(0, Math.min(1, (p - segStart) / slice));
          localProgressRef.current[i] = local;

          const wipeStart = segStart - slice * 0.32;
          const wipeEnd = segStart + slice * 0.04;
          const wipe =
            i === 0
              ? 1
              : Math.max(0, Math.min(1, (p - wipeStart) / (wipeEnd - wipeStart)));

          const panel = panelRefs.current[i];
          if (panel && i > 0 && !reduced.matches) {
            const easedWipe = 1 - Math.pow(1 - wipe, 3);
            panel.style.transform = `translate3d(0, ${((1 - easedWipe) * 100).toFixed(2)}%, 0)`;
          }

          const cap = captionRefs.current[i];
          const rule = ruleRefs.current[i];
          const capIn = i === 0 ? 1 : Math.min(1, Math.max(0, (wipe - 0.3) / 0.48));
          const capOut = i === total - 1 ? 1 : 1 - Math.max(0, (local - 0.84) / 0.14);
          const vis = Math.max(0, Math.min(1, capIn * capOut));

          if (cap) {
            cap.style.opacity = vis.toFixed(3);
            cap.style.transform = reduced.matches
              ? "none"
              : `translate3d(0, ${((1 - capIn) * 24).toFixed(1)}px, 0)`;
          }
          if (rule) {
            rule.style.transform = `scaleX(${vis.toFixed(3)})`;
          }
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, []);

    return (
      <section
        ref={ref}
        id="multiverse"
        aria-label="Scroll-Scrubbed Multiverse & Doctor Doom Chapters"
        className="relative z-20 h-[620vh]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030507]">
          {CURTAIN_SCENES.map((scene, index) => (
            <div
              key={scene.id}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              style={{
                transform: index === 0 ? "translate3d(0, 0%, 0)" : "translate3d(0, 100%, 0)",
                zIndex: index + 1,
              }}
              className="absolute inset-0 h-full w-full will-change-transform bg-[#030507]"
            >
              <div className="living-cinema-breath absolute inset-0 h-full w-full">
                {scene.id === "earth-shatters" ? (
                  <EarthShattersCanvas
                    getProgress={() => localProgressRef.current[index] ?? 0}
                    ariaLabel="Doctor Doom pressing his armored gauntlet onto rocky earth with crackling emerald shockwave"
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <ScrollFrameCanvas
                    sequenceDir={scene.seq.dir}
                    frameCount={scene.seq.frames}
                    getProgress={() => localProgressRef.current[index] ?? 0}
                    maxFps={24}
                    ariaLabel={`${scene.title} scroll-scrubbed scene`}
                    className="absolute inset-0 h-full w-full"
                  />
                )}
              </div>

              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(3,5,7,0.58) 0%, rgba(3,5,7,0.06) 36%, rgba(3,5,7,0.18) 62%, rgba(3,5,7,0.94) 100%)",
                }}
              />

              {index > 0 && (
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${scene.accentHex} 50%, transparent 100%)`,
                  }}
                />
              )}

              <div className="relative z-10 flex h-full w-full flex-col justify-between px-5 pb-12 pt-24 sm:px-10 lg:px-14">
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] sm:text-xs tracking-[0.34em] uppercase"
                    style={{ color: scene.accentHex }}
                  >
                    {scene.eyebrow}
                  </span>
                  <span className="font-mono text-xs tracking-[0.28em] text-white/80">
                    {scene.indexLabel}
                  </span>
                </div>

                <div
                  ref={(el) => {
                    captionRefs.current[index] = el;
                  }}
                  className="max-w-3xl will-change-transform"
                >
                  <p
                    className="font-sovereign text-xs sm:text-sm uppercase tracking-[0.28em]"
                    style={{ color: scene.accentHex }}
                  >
                    {scene.subtitle}
                  </p>
                  <h2 className="mt-1.5 font-display text-5xl sm:text-7xl lg:text-[6.4rem] font-extrabold uppercase leading-[0.84] tracking-[0.02em] metallic-title vel-skew drop-shadow-[0_12px_36px_rgba(0,0,0,0.92)]">
                    {scene.title}
                  </h2>
                  <span
                    ref={(el) => {
                      ruleRefs.current[index] = el;
                    }}
                    style={{
                      background: `linear-gradient(90deg, ${scene.accentHex} 0%, transparent 100%)`,
                    }}
                    className="mt-3.5 block h-[1px] w-44 origin-left will-change-transform"
                    aria-hidden="true"
                  />
                  <p className="mt-3.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#e2eaf0]/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
                    {scene.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 z-30 h-[2px] bg-white/10"
            aria-hidden="true"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#34d399]"
              style={{ transform: "scaleX(0.03)" }}
            />
          </div>
        </div>
      </section>
    );
  }
);
