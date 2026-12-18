"use client";

import { useEffect, useRef } from "react";

export type CinemaVfxMode =
  | "none"
  | "optic-crimson"
  | "thunder-cyan"
  | "emerald-sorcery"
  | "mjolnir-gold"
  | "doom-incursion"
  | "emerald-portal";

interface ScrollFrameCanvasProps {
  sequenceDir: string;
  frameCount: number;
  getProgress: () => number;
  className?: string;
  eager?: boolean;
  maxFps?: number;
  vfxMode?: CinemaVfxMode;
  ariaLabel: string;
}

interface VfxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

function padFrame(index: number): string {
  return String(index).padStart(3, "0");
}

function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function ScrollFrameCanvas({
  sequenceDir,
  frameCount,
  getProgress,
  className = "",
  eager = false,
  maxFps = 28,
  vfxMode = "none",
  ariaLabel,
}: ScrollFrameCanvasProps): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frameCount <= 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: Array<HTMLImageElement | null> = new Array(frameCount).fill(null);
    const loaded: boolean[] = new Array(frameCount).fill(false);
    let startedLoading = false;
    let isNearViewport = eager;
    let disposed = false;

    const loadFrame = (idx: number): void => {
      if (disposed || images[idx]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = `${sequenceDir}/f_${padFrame(idx + 1)}.webp`;
      img.onload = () => {
        if (!disposed) loaded[idx] = true;
      };
      images[idx] = img;
    };

    const startProgressiveLoad = (): void => {
      if (startedLoading || disposed) return;
      startedLoading = true;
      for (let i = 0; i < frameCount; i += 3) {
        loadFrame(i);
      }
      window.setTimeout(() => {
        if (disposed) return;
        for (let i = 0; i < frameCount; i += 1) {
          if (i % 3 !== 0) loadFrame(i);
        }
      }, 45);
    };

    loadFrame(0);
    if (eager) startProgressiveLoad();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) startProgressiveLoad();
      },
      { rootMargin: "1400px 0px" }
    );
    observer.observe(canvas);

    const particles: VfxParticle[] =
      vfxMode === "none"
        ? []
        : Array.from({ length: 52 }, (_, i) => ({
            x: seeded(i, 1),
            y: 0.25 + seeded(i, 2) * 0.72,
            vx: (seeded(i, 3) - 0.5) * 0.06,
            vy: -(0.06 + seeded(i, 4) * 0.16),
            size: 1.2 + seeded(i, 5) * 3.0,
            phase: seeded(i, 6) * Math.PI * 2,
          }));

    let cssW = 0;
    let cssH = 0;
    let dirtySize = true;
    const syncCanvasSize = (): void => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      cssW = nextW;
      cssH = nextH;
      dirtySize = true;
    };

    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(canvas);
    syncCanvasSize();

    const findNearestLoaded = (target: number): HTMLImageElement | null => {
      if (loaded[target] && images[target]) return images[target];
      for (let offset = 1; offset < frameCount; offset += 1) {
        if (target - offset >= 0 && loaded[target - offset] && images[target - offset]) {
          return images[target - offset];
        }
        if (target + offset < frameCount && loaded[target + offset] && images[target + offset]) {
          return images[target + offset];
        }
      }
      return null;
    };

    const drawCover = (
      img: HTMLImageElement,
      alpha: number,
      shakeX: number,
      shakeY: number
    ): void => {
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cssW / cssH;
      const overscan = vfxMode === "none" ? 1.03 : 1.06;
      let drawW = cssW;
      let drawH = cssH;
      if (canvasAspect > imgAspect) {
        drawW = cssW * overscan;
        drawH = drawW / imgAspect;
      } else {
        drawH = cssH * overscan;
        drawW = drawH * imgAspect;
      }
      const dx = (cssW - drawW) * 0.5 + shakeX;
      const dy = (cssH - drawH) * 0.5 + shakeY;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    };

    const drawVfxOverlay = (p: number, t: number): void => {
      if (vfxMode === "none") return;
      const peak = Math.sin(Math.max(0, Math.min(1, p)) * Math.PI);

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      if (vfxMode === "optic-crimson") {
        const cx = cssW * 0.48;
        const cy = cssH * 0.34;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cssW * 0.55);
        g.addColorStop(0, `rgba(254, 215, 170, ${(peak * 0.32).toFixed(3)})`);
        g.addColorStop(0.35, `rgba(239, 68, 68, ${(peak * 0.24).toFixed(3)})`);
        g.addColorStop(1, "rgba(239, 68, 68, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cssW, cssH);

        for (let i = 0; i < particles.length; i += 1) {
          const pt = particles[i];
          const age = (t * 0.55 + pt.phase) % 1;
          const px = (pt.x + Math.sin(t * 2.4 + pt.phase) * 0.02) * cssW;
          const py = (pt.y + pt.vy * age * 2.6) * cssH;
          const a = Math.sin(age * Math.PI) * (0.35 + peak * 0.55);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(251, 146, 60, ${a.toFixed(3)})`
              : `rgba(254, 202, 202, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (vfxMode === "thunder-cyan") {
        const pulse = 0.5 + 0.5 * Math.sin(t * 3.8);
        const cx = cssW * 0.5;
        const cy = cssH * 0.38;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cssW * 0.58);
        g.addColorStop(0, `rgba(186, 230, 253, ${(peak * (0.18 + pulse * 0.12)).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(56, 189, 248, ${(peak * 0.16).toFixed(3)})`);
        g.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cssW, cssH);

        if (peak > 0.25) {
          ctx.strokeStyle = `rgba(186, 230, 253, ${(peak * 0.32 * pulse).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          let lx = cssW * (0.28 + 0.44 * ((Math.sin(Math.floor(t * 2.5)) + 1) * 0.5));
          let ly = 0;
          ctx.moveTo(lx, ly);
          for (let seg = 1; seg <= 6; seg += 1) {
            lx += Math.sin(t * 7 + seg * 2.3) * cssW * 0.045;
            ly = (seg / 6) * cssH * 0.58;
            ctx.lineTo(lx, ly);
          }
          ctx.stroke();
        }

        for (let i = 0; i < particles.length; i += 1) {
          const pt = particles[i];
          const age = (t * 0.62 + pt.phase) % 1;
          const px = (pt.x + pt.vx * age * 5) * cssW;
          const py = (pt.y + pt.vy * age * 2.4) * cssH;
          const a = Math.sin(age * Math.PI) * (0.3 + peak * 0.5);
          ctx.fillStyle = `rgba(125, 211, 252, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, pt.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (vfxMode === "emerald-sorcery" || vfxMode === "emerald-portal") {
        const cx = cssW * 0.5;
        const cy = vfxMode === "emerald-portal" ? cssH * 0.46 : cssH * 0.58;
        const ringP = (p * 1.4 + (t * 0.2) % 1) % 1;
        const maxR = Math.max(cssW, cssH) * 0.56;
        const r = maxR * (0.1 + ringP * 0.9);
        const rAlpha = (1 - ringP) * peak * 0.35;

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52, 211, 153, ${rAlpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        for (let i = 0; i < particles.length; i += 1) {
          const pt = particles[i];
          const age = (t * 0.38 + pt.phase) % 1;
          const px = (pt.x + Math.sin(t * 1.9 + pt.phase) * 0.018) * cssW;
          const py = (pt.y + pt.vy * age * 2.2) * cssH;
          const a = Math.sin(age * Math.PI) * (0.32 + peak * 0.52);
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(209, 250, 229, ${a.toFixed(3)})`
              : `rgba(52, 211, 153, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (vfxMode === "mjolnir-gold" || vfxMode === "doom-incursion") {
        const catchBurst =
          vfxMode === "mjolnir-gold"
            ? Math.exp(-Math.pow((p - 0.64) / 0.14, 2))
            : peak * 0.6;
        const cx = cssW * 0.5;
        const cy = cssH * 0.48;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cssW * 0.52);
        g.addColorStop(0, `rgba(254, 243, 199, ${(catchBurst * 0.34).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(245, 158, 11, ${(catchBurst * 0.16).toFixed(3)})`);
        g.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cssW, cssH);

        for (let i = 0; i < particles.length; i += 1) {
          const pt = particles[i];
          const age = (t * 0.3 + pt.phase) % 1;
          const px = (pt.x + pt.vx * age * 3) * cssW;
          const py = (pt.y + pt.vy * age * 1.8) * cssH;
          const a = Math.sin(age * Math.PI) * (0.28 + catchBurst * 0.45);
          ctx.fillStyle = `rgba(253, 230, 138, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, pt.size * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let smoothIdx = Math.max(0, Math.min(1, getProgress())) * (frameCount - 1);
    let lastRenderedVal = -999;
    let lastTime = performance.now();
    let rafId = 0;

    const render = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      if (isNearViewport || lastRenderedVal < 0) {
        const progress = Math.max(0, Math.min(1, getProgress()));
        const targetIdx = progress * (frameCount - 1);
        const diff = targetIdx - smoothIdx;

        const dampedStep = diff * (1 - Math.exp(-6.8 * dt));
        const maxStep = maxFps * dt;
        const clampedStep =
          Math.abs(dampedStep) > maxStep
            ? Math.sign(dampedStep) * maxStep
            : dampedStep;

        smoothIdx = Math.max(0, Math.min(frameCount - 1, smoothIdx + clampedStep));
        const hasLiveVfx = vfxMode !== "none" && !reduced.matches;

        if (dirtySize || hasLiveVfx || Math.abs(smoothIdx - lastRenderedVal) > 0.015) {
          const baseIdx = Math.floor(smoothIdx);
          const nextIdx = Math.min(frameCount - 1, baseIdx + 1);
          const frac = smoothIdx - baseIdx;

          const baseImg = findNearestLoaded(baseIdx);
          const nextImg = loaded[nextIdx] ? images[nextIdx] : null;

          if (baseImg && baseImg.naturalWidth > 0 && cssW > 0 && cssH > 0) {
            const t = now * 0.001;
            const normP = smoothIdx / Math.max(1, frameCount - 1);

            let tremor = 0;
            if (hasLiveVfx) {
              if (vfxMode === "optic-crimson") {
                tremor = Math.sin(normP * Math.PI) * 5.0;
              } else if (vfxMode === "thunder-cyan") {
                tremor = Math.sin(normP * Math.PI) * 4.2;
              } else if (vfxMode === "emerald-sorcery") {
                tremor = Math.sin(normP * Math.PI) * 3.8;
              } else if (vfxMode === "mjolnir-gold") {
                tremor = Math.exp(-Math.pow((normP - 0.64) / 0.1, 2)) * 4.5;
              } else if (vfxMode === "doom-incursion") {
                tremor = Math.sin(normP * Math.PI) * 2.4;
              }
            }

            const shakeX = tremor * Math.sin(t * 43);
            const shakeY = tremor * Math.cos(t * 37);

            drawCover(baseImg, 1, shakeX, shakeY);
            if (nextImg && nextImg !== baseImg && frac > 0.02 && nextImg.naturalWidth > 0) {
              drawCover(nextImg, frac, shakeX, shakeY);
            }
            ctx.globalAlpha = 1;

            if (hasLiveVfx) {
              drawVfxOverlay(normP, t);
            }

            lastRenderedVal = smoothIdx;
            dirtySize = false;
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [sequenceDir, frameCount, getProgress, eager, maxFps, vfxMode]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={`block h-full w-full ${className}`}
    />
  );
}
