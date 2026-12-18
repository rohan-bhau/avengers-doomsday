"use client";

import { forwardRef, useEffect, useRef } from "react";
import { TIMELINE_PANELS } from "@/data/doomsdayData";
import { scrollRig, VIEW } from "@/lib/scrollRig";
import { ScrollFrameCanvas } from "@/components/ui/ScrollFrameCanvas";
import { EarthShattersCanvas } from "@/components/ui/EarthShattersCanvas";

export const CinematicTimelineSection = forwardRef<HTMLElement>(
  function CinematicTimelineSection(_props, ref): React.ReactElement {
    const trackRef = useRef<HTMLDivElement>(null);
    const scrubberRef = useRef<HTMLDivElement>(null);
    const panelProgressRef = useRef<number[]>(TIMELINE_PANELS.map(() => 0));

    useEffect(() => {
      let rafId = 0;
      const count = TIMELINE_PANELS.length;

      const tick = (): void => {
        const p = scrollRig.timelineProgress;
        if (trackRef.current) {
          const maxShift = Math.max(0, trackRef.current.scrollWidth - VIEW.width + 96);
          const x = -p * maxShift;
          trackRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
        }
        if (scrubberRef.current) {
          scrubberRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
        }

        for (let i = 0; i < count; i += 1) {
          const center = count > 1 ? i / (count - 1) : 0;
          const windowSpan = 0.55;
          const local = (p - (center - windowSpan * 0.5)) / windowSpan;
          panelProgressRef.current[i] = Math.max(0, Math.min(1, local));
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, []);

    return (
      <section
        ref={ref}
        id="timeline-reel"
        aria-label="The Cinematic Timeline"
        className="relative z-20 h-[340vh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pb-9 pt-24 sm:px-10 lg:px-14">
          <div
            className="pointer-events-none absolute -left-24 -top-20 h-[440px] w-[580px] opacity-40"
            style={{
              background:
                "radial-gradient(circle at 26% 24%, rgba(245, 158, 11, 0.36) 0%, rgba(16, 185, 129, 0.08) 46%, transparent 74%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.36em] uppercase text-[#f59e0b]">
              SECTION 05
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.88] tracking-[0.03em] metallic-title">
              THE CINEMATIC TIMELINE
            </h2>
          </div>

          <div className="relative z-10 my-auto w-full overflow-visible py-4">
            <div
              ref={trackRef}
              className="flex w-max items-center gap-7 sm:gap-10 pr-24 will-change-transform"
            >
              {TIMELINE_PANELS.map((panel, index) => (
                <figure
                  key={panel.id}
                  className="relative w-[84vw] sm:w-[66vw] lg:w-[54vw] max-w-[780px] shrink-0 overflow-hidden border border-white/12 bg-[#030507] shadow-[0_28px_80px_rgba(0,0,0,0.88)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    {panel.id === "panel-ground" ? (
                      <EarthShattersCanvas
                        getProgress={() => panelProgressRef.current[index] ?? 0}
                        ariaLabel={`${panel.title} armored gauntlet emerald shockwave`}
                        className="absolute inset-0 h-full w-full"
                      />
                    ) : (
                      <ScrollFrameCanvas
                        sequenceDir={panel.seq.dir}
                        frameCount={panel.seq.frames}
                        getProgress={() => panelProgressRef.current[index] ?? 0}
                        ariaLabel={`${panel.title} cinematic frame sequence`}
                        className="absolute inset-0 h-full w-full"
                      />
                    )}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(3,5,7,0.22) 0%, rgba(3,5,7,0.02) 45%, rgba(3,5,7,0.88) 100%)",
                      }}
                    />
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-5 py-4 sm:px-6 sm:py-5">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#34d399]">
                          {panel.index} · {panel.label}
                        </p>
                        <p className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] text-white">
                          {panel.title}
                        </p>
                      </div>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-white/55">
              01
            </span>
            <div className="h-[1.5px] flex-1 bg-white/12 overflow-hidden">
              <div
                ref={scrubberRef}
                className="h-full w-full origin-left bg-white/85"
                style={{ transform: "scaleX(0.04)" }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#34d399]">
              0{TIMELINE_PANELS.length}
            </span>
          </div>
        </div>
      </section>
    );
  }
);
