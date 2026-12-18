"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { ORBIT_CHARACTERS } from "@/data/doomsdayData";
import { scrollRig, VIEW } from "@/lib/scrollRig";
import { SmartClipVideo } from "@/components/ui/SmartClipVideo";

export const CharacterOrbitSection = forwardRef<HTMLElement>(
  function CharacterOrbitSection(_props, ref): React.ReactElement {
    const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
    const hudRef = useRef<HTMLDivElement>(null);
    const [frontIndex, setFrontIndex] = useState<number>(0);
    const lastFrontRef = useRef<number>(0);

    useEffect(() => {
      let rafId = 0;
      const count = ORBIT_CHARACTERS.length;

      const tick = (): void => {
        const active = scrollRig.orbitActive;
        const isVisible = active > 0.015;
        const vw = VIEW.width;
        const vh = VIEW.height;
        const isCompact = vw < 768;

        const rx = isCompact ? vw * 0.44 : Math.min(vw * 0.36, 520);
        const ry = isCompact ? vh * 0.075 : Math.min(vh * 0.13, 118);

        let bestIndex = 0;
        let bestDepth = -Infinity;

        for (let i = 0; i < count; i += 1) {
          const card = cardRefs.current[i];
          if (!card) continue;

          if (!isVisible) {
            card.style.visibility = "hidden";
            card.style.opacity = "0";
            continue;
          }

          const theta = scrollRig.orbitAngle + (i / count) * Math.PI * 2;
          const depth = Math.cos(theta);
          const lateral = Math.sin(theta);

          if (depth > bestDepth) {
            bestDepth = depth;
            bestIndex = i;
          }

          const x = lateral * rx;
          const y = depth * ry + (isCompact ? vh * 0.05 : -vh * 0.01);
          const scale = isCompact
            ? 0.46 + (depth + 1) * 0.28
            : 0.58 + (depth + 1) * 0.28;

          const frontBoost = depth > 0.35 ? 1 : 0.22 + Math.max(0, depth + 1) * 0.36;
          const opacity = active * (isCompact && depth < 0.2 ? frontBoost * 0.36 : frontBoost);
          const rotateY = -lateral * (isCompact ? 30 : 22);
          const blurPx = depth < 0 ? Math.min(3.8, Math.abs(depth) * 4.0) : 0;

          card.style.visibility = "visible";
          if (depth > 0.65) {
            card.style.zIndex = "15";
          } else if (depth >= 0) {
            card.style.zIndex = "13";
          } else {
            card.style.zIndex = "6";
          }
          card.style.opacity = opacity.toFixed(3);
          card.style.filter =
            blurPx > 0.15
              ? `blur(${blurPx.toFixed(2)}px) brightness(0.58)`
              : `brightness(${(0.86 + Math.max(0, depth) * 0.18).toFixed(2)})`;
          card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) perspective(1100px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        }

        if (hudRef.current) {
          hudRef.current.style.opacity = active.toFixed(3);
          hudRef.current.style.visibility = isVisible ? "visible" : "hidden";
        }

        if (isVisible && bestIndex !== lastFrontRef.current) {
          lastFrontRef.current = bestIndex;
          setFrontIndex(bestIndex);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, []);

    const activeCharacter = ORBIT_CHARACTERS[frontIndex] ?? ORBIT_CHARACTERS[0];

    return (
      <>
        {/* Keep wrapper free of stacking contexts so cards straddle the z-10 WebGL canvas */}
        <div>
          {ORBIT_CHARACTERS.map((character, index) => (
            <div
              key={character.slug}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                visibility: "hidden",
                opacity: 0,
                boxShadow: `0 24px 65px rgba(0,0,0,0.92), 0 0 0 1px ${character.accentHex}44`,
              }}
              className="pointer-events-none fixed left-1/2 top-1/2 w-[235px] sm:w-[275px] lg:w-[325px] aspect-[16/10] overflow-hidden bg-[#05090d] will-change-transform"
            >
              <SmartClipVideo
                src={character.clipSrc}
                poster={character.posterSrc}
                ariaLabel={`${character.name} cinematic preview`}
                className="absolute inset-0 h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(3,5,7,0.04) 0%, rgba(3,5,7,0.14) 58%, rgba(3,5,7,0.92) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p
                  className="font-mono text-[9px] tracking-[0.28em] uppercase"
                  style={{ color: character.accentHex }}
                >
                  {character.faction}
                </p>
                <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.04em] text-white">
                  {character.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          ref={hudRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-5 pb-8 pt-24 sm:px-10 lg:px-14"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.36em] uppercase text-[#34d399]">
                SECTION 03 · THE CONVERGENCE
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[0.03em] metallic-title">
                ASSEMBLE ACROSS REALITIES
              </h2>
            </div>
            <p className="hidden sm:block font-mono text-[11px] tracking-[0.28em] uppercase text-white/60">
              0{frontIndex + 1} / 0{ORBIT_CHARACTERS.length}
            </p>
          </div>

          <div className="mx-auto w-full max-w-xl bg-[#030507]/70 px-5 py-3 text-center backdrop-blur-xs">
            <p
              className="font-mono text-[10px] tracking-[0.32em] uppercase"
              style={{ color: activeCharacter.accentHex }}
            >
              {activeCharacter.alias} · {activeCharacter.faction}
            </p>
            <p className="mt-1 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-white">
              {activeCharacter.name}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#cfd8e0]/88">
              {activeCharacter.description}
            </p>
          </div>
        </div>

        <section
          ref={ref}
          id="orbit"
          aria-label="3D Character Convergence Orbit"
          className="relative h-[380vh]"
        >
          <span className="sr-only">
            Six key characters orbiting Doctor Doom in 3D space.
          </span>
        </section>
      </>
    );
  }
);
