"use client";

import { forwardRef, useEffect, useRef } from "react";
import { KINETIC_BEATS, type KineticBeat } from "@/data/doomsdayData";
import { scrollRig } from "@/lib/scrollRig";
import { ScrollFrameCanvas, type CinemaVfxMode } from "@/components/ui/ScrollFrameCanvas";

const BEAT_VFX_MAP: Record<string, CinemaVfxMode> = {
  "cyclops-beat": "optic-crimson",
  "thor-beat": "thunder-cyan",
  "doom-sorcery-beat": "emerald-sorcery",
  "steve-mjolnir-beat": "mjolnir-gold",
  "doom-legion-beat": "doom-incursion",
};

interface BeatStageProps {
  beat: KineticBeat;
  getProgress: () => number;
}

function KineticBeatStage({ beat, getProgress }: BeatStageProps): React.ReactElement {
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const tick = (): void => {
      const p = getProgress();

      if (titleWrapRef.current) {
        const enter = Math.min(1, Math.max(0, (p - 0.04) / 0.25));
        const exit = 1 - Math.min(1, Math.max(0, (p - 0.8) / 0.18));
        const alpha = enter * exit;
        const scale = reduced.matches ? 1 : 0.91 + enter * 0.09 + p * 0.035;
        const y = reduced.matches ? 0 : (1 - enter) * 32 - Math.max(0, p - 0.8) * 52;
        titleWrapRef.current.style.opacity = alpha.toFixed(3);
        titleWrapRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (ruleRef.current) {
        const grow = Math.min(1, Math.max(0, (p - 0.12) / 0.28));
        const exit = 1 - Math.min(1, Math.max(0, (p - 0.8) / 0.18));
        ruleRef.current.style.transform = `scaleX(${(grow * exit).toFixed(3)})`;
      }

      if (frameWrapRef.current && !reduced.matches) {
        const scale = 1.02 + p * 0.09;
        frameWrapRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [getProgress]);

  const isCenter = beat.layout === "cosmic-center";
  const isRight = beat.layout === "spotlight-right";

  return (
    <div className="relative h-[195vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#030507]">
        <div className="living-cinema-breath absolute inset-0 h-full w-full">
          <div
            ref={frameWrapRef}
            className={`absolute inset-0 h-full w-full will-change-transform ${
              isCenter ? "opacity-84" : "opacity-96"
            }`}
          >
            <ScrollFrameCanvas
              sequenceDir={beat.seq.dir}
              frameCount={beat.seq.frames}
              getProgress={getProgress}
              maxFps={24}
              vfxMode={BEAT_VFX_MAP[beat.id] ?? "none"}
              ariaLabel={`${beat.titleLines.join(" ")} scroll-scrubbed scene`}
            />
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isCenter
              ? `radial-gradient(ellipse 72% 62% at 50% 50%, ${beat.accentHex}1c 0%, rgba(3,5,7,0.42) 56%, rgba(3,5,7,0.96) 100%)`
              : `linear-gradient(180deg, rgba(3,5,7,0.58) 0%, rgba(3,5,7,0.12) 38%, rgba(3,5,7,0.22) 62%, rgba(3,5,7,0.95) 100%)`,
          }}
        />

        <div
          className={`relative z-10 flex h-full w-full flex-col px-5 sm:px-10 lg:px-16 ${
            isCenter
              ? "items-center justify-center text-center"
              : isRight
                ? "items-end justify-end pb-16 sm:pb-20 text-right"
                : "items-start justify-end pb-16 sm:pb-20 text-left"
          }`}
        >
          <div ref={titleWrapRef} className="max-w-4xl will-change-transform">
            <p
              className="font-mono text-[10px] sm:text-xs tracking-[0.4em] uppercase"
              style={{ color: beat.accentHex }}
            >
              {beat.eyebrow}
            </p>
            <h2
              className="mt-2 font-display font-extrabold uppercase leading-[0.83] tracking-[0.03em] text-5xl sm:text-7xl lg:text-[7rem]"
              style={{
                color: isCenter ? "#e4f9ff" : undefined,
                textShadow: `0 0 46px ${beat.titleGlow}, 0 10px 36px rgba(0,0,0,0.94)`,
              }}
            >
              {beat.titleLines.map((line) => (
                <span
                  key={line}
                  className={isCenter ? "block" : "block metallic-title"}
                >
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-2.5 font-sovereign text-xs sm:text-sm uppercase tracking-[0.26em] text-white/85">
              {beat.subtitle}
            </p>
            <span
              ref={ruleRef}
              style={{
                background: isCenter
                  ? `linear-gradient(90deg, transparent 0%, ${beat.accentHex} 50%, transparent 100%)`
                  : isRight
                    ? `linear-gradient(270deg, ${beat.accentHex} 0%, transparent 100%)`
                    : `linear-gradient(90deg, ${beat.accentHex} 0%, transparent 100%)`,
                transform: "scaleX(0)",
              }}
              className={`mt-3 block h-[1px] w-48 will-change-transform ${
                isCenter ? "mx-auto origin-center" : isRight ? "ml-auto origin-right" : "origin-left"
              }`}
              aria-hidden="true"
            />
            <p
              className={`mt-3.5 max-w-lg text-xs sm:text-base leading-relaxed text-[#e2eaf0]/90 ${
                isCenter ? "mx-auto" : isRight ? "ml-auto" : ""
              }`}
            >
              {beat.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const KineticBeatsSection = forwardRef<
  HTMLElement,
  { beatRefs: React.MutableRefObject<Array<HTMLDivElement | null>> }
>(function KineticBeatsSection({ beatRefs }, ref): React.ReactElement {
  const getters = [
    () => scrollRig.beat0Progress,
    () => scrollRig.beat1Progress,
    () => scrollRig.beat2Progress,
    () => scrollRig.beat3Progress,
    () => scrollRig.beat4Progress,
  ];

  return (
    <section
      ref={ref}
      id="spotlights"
      aria-label="Character Cinema Spotlights"
      className="relative z-20"
    >
      {KINETIC_BEATS.map((beat, index) => (
        <div
          key={beat.id}
          ref={(el) => {
            beatRefs.current[index] = el;
          }}
        >
          <KineticBeatStage beat={beat} getProgress={getters[index]} />
        </div>
      ))}
    </section>
  );
});
