"use client";

import { forwardRef, useEffect, useRef } from "react";
import { FRAME_SEQUENCES, SAGA_MILESTONES } from "@/data/doomsdayData";
import { scrollRig } from "@/lib/scrollRig";
import { ScrollFrameCanvas } from "@/components/ui/ScrollFrameCanvas";
import { McuMovieLogo } from "@/components/ui/McuMovieLogos";

export const RoadToDoomsdaySection = forwardRef<HTMLElement>(
  function RoadToDoomsdaySection(_props, ref): React.ReactElement {
    const trunkFillRef = useRef<HTMLDivElement>(null);
    const trunkTipRef = useRef<HTMLDivElement>(null);
    const branchFillRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const logoWrapRefs = useRef<Array<HTMLDivElement | null>>([]);

    useEffect(() => {
      let rafId = 0;
      const count = SAGA_MILESTONES.length;

      const tick = (): void => {
        const p = Math.max(0, Math.min(1, scrollRig.spineProgress));

        if (trunkFillRef.current) {
          trunkFillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
        }
        if (trunkTipRef.current) {
          trunkTipRef.current.style.top = `${(p * 100).toFixed(2)}%`;
          trunkTipRef.current.style.opacity = p > 0.005 && p < 0.996 ? "1" : "0";
        }

        for (let i = 0; i < count; i += 1) {
          const threshold = count > 1 ? i / (count - 1) : 0;
          const act = Math.max(0, Math.min(1, (p - (threshold - 0.02)) / 0.045));
          const isLit = act > 0.45;
          const milestone = SAGA_MILESTONES[i];

          const branch = branchFillRefs.current[i];
          if (branch) {
            branch.style.transform = `scaleX(${act.toFixed(3)})`;
          }

          const node = nodeRefs.current[i];
          if (node) {
            node.style.backgroundColor = isLit ? milestone.accentHex : "#030507";
            node.style.borderColor = isLit ? milestone.accentHex : "rgba(255,255,255,0.3)";
            node.style.boxShadow = isLit ? `0 0 16px ${milestone.glowHex}` : "none";
            node.style.transform = `translate(-50%, -50%) rotate(45deg) scale(${(0.82 + act * 0.4).toFixed(2)})`;
          }

          const logo = logoWrapRefs.current[i];
          if (logo) {
            const gray = Math.max(0, 1 - act);
            const opacity = 0.2 + act * 0.8;
            const scale = 0.93 + act * 0.07;
            logo.style.opacity = opacity.toFixed(3);
            logo.style.filter =
              act > 0.55
                ? `grayscale(${gray.toFixed(2)}) drop-shadow(0 0 20px ${milestone.glowHex})`
                : `grayscale(${gray.toFixed(2)})`;
            logo.style.transform = `scale(${scale.toFixed(3)})`;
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
        id="road"
        aria-label="The Road to Doomsday — Complete 39-Film MCU Chronology"
        className="relative z-20 px-5 py-32 sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-7 py-6">
            <div
              className="pointer-events-none absolute bottom-0 left-5 top-0 w-[2px] bg-white/14 sm:left-1/2 sm:-translate-x-1/2"
              aria-hidden="true"
            >
              <div
                ref={trunkFillRef}
                style={{
                  transform: "scaleY(0)",
                  background:
                    "linear-gradient(180deg, #f59e0b 0%, #38bdf8 22%, #ef4444 40%, #a78bfa 58%, #f59e0b 74%, #38bdf8 88%, #10b981 100%)",
                  boxShadow: "0 0 18px rgba(52, 211, 153, 0.5)",
                }}
                className="h-full w-full origin-top will-change-transform"
              />
              <div
                ref={trunkTipRef}
                style={{ top: "0%", opacity: 0 }}
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_22px_6px_rgba(52,211,153,0.95)]"
              />
            </div>

            <ol className="space-y-9 sm:space-y-12">
              {SAGA_MILESTONES.map((item, index) => {
                const isRight = item.side === "right";
                return (
                  <li key={item.id} className="relative">
                    {item.phaseBanner && (
                      <div className="mb-7 sm:mb-9 flex items-center justify-start sm:justify-center pl-12 sm:pl-0">
                        <span className="relative z-10 border border-white/15 bg-[#030507] px-3.5 py-1 font-mono text-[10px] tracking-[0.34em] uppercase text-[#34d399]">
                          {item.phaseBanner}
                        </span>
                      </div>
                    )}

                    <div className="relative pl-14 sm:pl-0 sm:grid sm:grid-cols-2 sm:items-center">
                      <span
                        ref={(el) => {
                          nodeRefs.current[index] = el;
                        }}
                        className="pointer-events-none absolute left-5 top-1/2 z-10 h-2.5 w-2.5 border sm:left-1/2"
                        style={{
                          transform: "translate(-50%, -50%) rotate(45deg) scale(0.82)",
                        }}
                        aria-hidden="true"
                      />

                      <div
                        className={`hidden sm:flex items-center absolute top-1/2 -translate-y-1/2 ${
                          isRight ? "left-1/2" : "right-1/2 flex-row-reverse"
                        }`}
                        aria-hidden="true"
                      >
                        <div className="relative h-[2px] w-10 bg-white/12 overflow-hidden">
                          <span
                            ref={(el) => {
                              branchFillRefs.current[index] = el;
                            }}
                            style={{
                              backgroundColor: item.accentHex,
                              boxShadow: `0 0 10px ${item.glowHex}`,
                              transform: "scaleX(0)",
                            }}
                            className={`block h-full w-full will-change-transform ${
                              isRight ? "origin-left" : "origin-right"
                            }`}
                          />
                        </div>
                        <span
                          className="px-2 font-mono text-[10px] tracking-[0.2em]"
                          style={{ color: item.accentHex }}
                        >
                          {item.year}
                        </span>
                      </div>

                      <div
                        className={
                          isRight
                            ? "sm:col-start-2 sm:pl-24 sm:text-left"
                            : "sm:col-start-1 sm:pr-24 sm:text-right"
                        }
                      >
                        <p
                          className="sm:hidden font-mono text-[10px] tracking-[0.26em] mb-1"
                          style={{ color: item.accentHex }}
                        >
                          {item.year}
                        </p>
                        <div
                          ref={(el) => {
                            logoWrapRefs.current[index] = el;
                          }}
                          style={{ opacity: 0.2, filter: "grayscale(1)" }}
                          className="inline-block will-change-transform"
                        >
                          <McuMovieLogo
                            id={item.id}
                            franchise={item.franchise}
                            mainText={item.logoMain}
                            subText={item.logoSub}
                            numeral={item.logoNumeral}
                            accentHex={item.accentHex}
                            align={item.side}
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-36 text-left lg:text-right">
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.36em] uppercase text-[#34d399]">
                THE INFINITY SAGA &amp; BEYOND
              </p>
              <h2 className="mt-2 font-display text-6xl sm:text-7xl lg:text-[6.2rem] font-extrabold uppercase leading-[0.83] tracking-[0.02em] metallic-title">
                THE ROAD
                <br />
                TO
                <br />
                <span className="emerald-title">DOOMSDAY</span>
              </h2>
              <p className="mt-6 max-w-sm lg:ml-auto text-sm sm:text-base leading-relaxed text-[#cfd8e0]/82">
                Every hero, every world, every sacrifice — thirty-nine films and eighteen
                years of saga have been building to this.
              </p>
              <p className="mt-5 font-mono text-[10px] tracking-[0.34em] uppercase text-white/45">
                2008 – 2026 · 6 PHASES · 39 FILMS
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

interface PortalClimaxSectionProps {
  onNavigateAnchor: (id: string) => void;
}

export const PortalClimaxSection = forwardRef<HTMLElement, PortalClimaxSectionProps>(
  function PortalClimaxSection({ onNavigateAnchor }, ref): React.ReactElement {
    const lockupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      let rafId = 0;
      const tick = (): void => {
        if (lockupRef.current) {
          const p = scrollRig.climaxProgress;
          const alpha = Math.max(0, Math.min(1, (p - 0.56) / 0.28));
          const lift = (1 - alpha) * 18;
          lockupRef.current.style.opacity = alpha.toFixed(3);
          lockupRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, []);

    return (
      <section
        ref={ref}
        id="climax"
        aria-label="Avengers: Doomsday Emerald Portal Reveal"
        className="relative z-20"
      >
        <div className="relative h-[260vh]">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030507]">
            <ScrollFrameCanvas
              sequenceDir={FRAME_SEQUENCES.portalClimax.dir}
              frameCount={FRAME_SEQUENCES.portalClimax.frames}
              getProgress={() => scrollRig.climaxProgress}
              maxFps={24}
              vfxMode="emerald-portal"
              ariaLabel="Emerald gothic portal opening into Avengers: Doomsday title"
              className="absolute inset-0 h-full w-full"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(3,5,7,0.96) 0%, rgba(3,5,7,0.74) 12%, rgba(3,5,7,0.04) 28%, rgba(3,5,7,0.06) 72%, rgba(3,5,7,0.96) 100%)",
              }}
              aria-hidden="true"
            />

            <div
              ref={lockupRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-12 z-20 flex flex-col items-center px-5 text-center will-change-transform"
            >
              <div className="flex items-center gap-4 font-mono text-[10px] sm:text-[11px] tracking-[0.38em] uppercase text-white/75">
                <span className="h-[1px] w-10 bg-white/30" aria-hidden="true" />
                <span>SEE IT IN</span>
                <span className="h-[1px] w-10 bg-white/30" aria-hidden="true" />
              </div>
              <p className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.26em] text-[#bae6fd] drop-shadow-[0_0_24px_rgba(56,189,248,0.45)]">
                INFINITY VISION · IMAX
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.4em] uppercase text-[#34d399]">
                ONLY IN THEATERS · DECEMBER 18, 2026
              </p>
            </div>
          </div>
        </div>

        <footer className="relative z-20 border-t border-white/10 bg-[#030507] px-5 py-12 sm:px-10 lg:px-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-extrabold uppercase tracking-[0.12em] text-white">
                DOOMSDAY<span className="text-[#10b981]">.</span>
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/45">
                Interactive scroll showcase crafted around official Marvel Studios
                footage. All marks and characters belong to Marvel Studios.
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/45">
                EXPLORE
              </p>
              <ul className="mt-3 space-y-2 text-xs uppercase tracking-[0.2em] text-white/80">
                {[
                  { id: "overview", label: "Overview" },
                  { id: "orbit", label: "Characters" },
                  { id: "timeline-reel", label: "Cinematic Timeline" },
                  { id: "road", label: "Road to Doomsday" },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateAnchor(link.id);
                      }}
                      className="hover:text-[#34d399] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/45">
                FOLLOW
              </p>
              <ul className="mt-3 space-y-2 text-xs uppercase tracking-[0.2em] text-white/80">
                <li>
                  <a
                    href="https://www.instagram.com/marvelstudios/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#34d399] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/MarvelStudios"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#34d399] transition-colors"
                  >
                    X
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/marvel"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#34d399] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.22em] uppercase text-white/45">
            <span>PHASE VI · AVENGERS: DOOMSDAY</span>
            <p>
              Developed by{" "}
              <a
                href="https://github.com/rohan-bhau"
                target="_blank"
                rel="noreferrer"
                className="text-[#34d399] underline decoration-[#34d399]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                bhau
              </a>
            </p>
          </div>
        </footer>
      </section>
    );
  }
);
