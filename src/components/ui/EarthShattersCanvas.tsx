"use client";

import { useEffect, useRef } from "react";

interface EarthShattersCanvasProps {
  getProgress: () => number;
  className?: string;
  ariaLabel: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

function seeded(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function EarthShattersCanvas({
  getProgress,
  className = "",
  ariaLabel,
}: EarthShattersCanvasProps): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let disposed = false;
    let isVisible = true;

    const imgImpact = new Image();
    imgImpact.src = "/images/doom-hand-impact.webp";
    const imgSurge = new Image();
    imgSurge.src = "/images/doom-hand-surge.webp";

    const faceCount = 25;
    const faceFrames: Array<HTMLImageElement | null> = new Array(faceCount).fill(null);
    const faceLoaded: boolean[] = new Array(faceCount).fill(false);

    const sentinelStart = 56;
    const sentinelCount = 50;
    const sentinels: Array<HTMLImageElement | null> = new Array(sentinelCount).fill(null);
    const sentinelLoaded: boolean[] = new Array(sentinelCount).fill(false);

    const loadSequences = (): void => {
      for (let i = 0; i < faceCount; i += 1) {
        const frameNum = String(i + 1).padStart(3, "0");
        const im = new Image();
        im.decoding = "async";
        im.src = `/frames/doom-sorcery/f_${frameNum}.webp`;
        im.onload = () => {
          if (!disposed) faceLoaded[i] = true;
        };
        faceFrames[i] = im;
      }

      window.setTimeout(() => {
        if (disposed) return;
        for (let i = 0; i < sentinelCount; i += 2) {
          const frameNum = String(sentinelStart + i).padStart(3, "0");
          const im = new Image();
          im.decoding = "async";
          im.src = `/frames/doom-ground/f_${frameNum}.webp`;
          im.onload = () => {
            if (!disposed) sentinelLoaded[i] = true;
          };
          sentinels[i] = im;
        }
      }, 60);

      window.setTimeout(() => {
        if (disposed) return;
        for (let i = 1; i < sentinelCount; i += 2) {
          const frameNum = String(sentinelStart + i).padStart(3, "0");
          const im = new Image();
          im.decoding = "async";
          im.src = `/frames/doom-ground/f_${frameNum}.webp`;
          im.onload = () => {
            if (!disposed) sentinelLoaded[i] = true;
          };
          sentinels[i] = im;
        }
      }, 140);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible && !faceFrames[0]) loadSequences();
      },
      { rootMargin: "1200px 0px" }
    );
    observer.observe(canvas);
    loadSequences();

    const sparks: Spark[] = Array.from({ length: 68 }, (_, i) => ({
      x: 0.24 + seeded(i, 1) * 0.54,
      y: 0.42 + seeded(i, 2) * 0.46,
      vx: (seeded(i, 3) - 0.5) * 0.05,
      vy: -(0.07 + seeded(i, 4) * 0.16),
      size: 1.4 + seeded(i, 5) * 3.2,
      phase: seeded(i, 6) * Math.PI * 2,
    }));

    let cssW = 0;
    let cssH = 0;
    const syncSize = (): void => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cssW = Math.max(1, Math.round(rect.width * dpr));
      cssH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== cssW || canvas.height !== cssH) {
        canvas.width = cssW;
        canvas.height = cssH;
      }
    };

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(canvas);
    syncSize();

    const drawCoverZoom = (
      img: HTMLImageElement,
      alpha: number,
      zoom: number,
      offsetX = 0,
      offsetY = 0
    ): void => {
      if (!img.complete || img.naturalWidth <= 0 || cssW <= 0 || cssH <= 0) return;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cssW / cssH;
      let drawW = cssW;
      let drawH = cssH;
      if (canvasAspect > imgAspect) {
        drawW = cssW * zoom;
        drawH = drawW / imgAspect;
      } else {
        drawH = cssH * zoom;
        drawW = drawH * imgAspect;
      }
      const dx = (cssW - drawW) * 0.5 + offsetX;
      const dy = (cssH - drawH) * 0.5 + offsetY;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    };

    const findNearest = (
      arr: Array<HTMLImageElement | null>,
      loadedArr: boolean[],
      target: number
    ): HTMLImageElement | null => {
      const len = arr.length;
      if (loadedArr[target] && arr[target]) return arr[target];
      for (let off = 1; off < len; off += 1) {
        if (target - off >= 0 && loadedArr[target - off]) return arr[target - off];
        if (target + off < len && loadedArr[target + off]) return arr[target + off];
      }
      return null;
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let smoothP = Math.max(0, Math.min(1, getProgress()));
    let lastTime = performance.now();
    let rafId = 0;

    const render = (now: number): void => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      if (isVisible && cssW > 0 && cssH > 0) {
        const targetP = Math.max(0, Math.min(1, getProgress()));
        smoothP += (targetP - smoothP) * (1 - Math.exp(-7 * dt));
        const t = now * 0.001;

        const surgeBlend = Math.max(0, Math.min(1, (smoothP - 0.1) / 0.28));
        const faceBlend = Math.max(0, Math.min(1, (smoothP - 0.42) / 0.12));
        const faceLocal = Math.max(0, Math.min(1, (smoothP - 0.42) / 0.36));
        const sentinelBlend = Math.max(0, Math.min(1, (smoothP - 0.76) / 0.12));
        const sentinelLocal = Math.max(0, Math.min(1, (smoothP - 0.76) / 0.24));

        const handZoom = reduced.matches ? 1.03 : 1.04 + smoothP * 0.16;
        const tremorAmp =
          reduced.matches
            ? 0
            : Math.sin(surgeBlend * Math.PI) * (1 - faceBlend) * 5.2 +
              Math.sin(faceLocal * Math.PI) * faceBlend * (1 - sentinelBlend) * 2.8;
        const shakeX = tremorAmp * Math.sin(t * 44);
        const shakeY = tremorAmp * Math.cos(t * 38);

        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#030507";
        ctx.fillRect(0, 0, cssW, cssH);

        if (faceBlend < 0.99) {
          const riseOutY = reduced.matches ? 0 : faceBlend * cssH * 0.06;
          drawCoverZoom(imgImpact, 1, handZoom, shakeX, shakeY + riseOutY);
          if (surgeBlend > 0.01) {
            drawCoverZoom(imgSurge, surgeBlend, handZoom, shakeX, shakeY + riseOutY);
          }

          if (surgeBlend > 0.05 && !reduced.matches) {
            const palmX = cssW * 0.51;
            const palmY = cssH * 0.71;
            const ringProgress = (surgeBlend * 1.45 + (t * 0.24) % 1) % 1;
            const maxR = Math.max(cssW, cssH) * 0.7;
            const r = maxR * (0.08 + ringProgress * 0.92);
            const ringAlpha = (1 - ringProgress) * surgeBlend * (1 - faceBlend) * 0.55;

            ctx.save();
            ctx.globalCompositeOperation = "screen";

            const glowGrad = ctx.createRadialGradient(palmX, palmY, 0, palmX, palmY, maxR * 0.54);
            glowGrad.addColorStop(0, `rgba(110, 231, 183, ${(surgeBlend * 0.38 * (1 - faceBlend)).toFixed(3)})`);
            glowGrad.addColorStop(0.45, `rgba(16, 185, 129, ${(surgeBlend * 0.2 * (1 - faceBlend)).toFixed(3)})`);
            glowGrad.addColorStop(1, "rgba(16, 185, 129, 0)");
            ctx.fillStyle = glowGrad;
            ctx.fillRect(0, 0, cssW, cssH);

            ctx.translate(palmX, palmY);
            ctx.scale(1, 0.38);
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(110, 231, 183, ${ringAlpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(2, cssW * 0.0045 * (1 - ringProgress * 0.6));
            ctx.shadowColor = "#10b981";
            ctx.shadowBlur = 24;
            ctx.stroke();
            ctx.restore();
          }
        }

        if (faceBlend > 0.01 && sentinelBlend < 0.99) {
          const fFloat = faceLocal * (faceCount - 1);
          const fBase = Math.floor(fFloat);
          const fNext = Math.min(faceCount - 1, fBase + 1);
          const fFrac = fFloat - fBase;
          const baseImg = findNearest(faceFrames, faceLoaded, fBase);
          const nextImg = faceLoaded[fNext] ? faceFrames[fNext] : null;
          const faceZoom = reduced.matches ? 1.04 : 1.05 + faceLocal * 0.1;
          const faceRiseY = reduced.matches ? 0 : (1 - faceBlend) * -cssH * 0.05;

          if (baseImg) {
            drawCoverZoom(baseImg, faceBlend * (1 - sentinelBlend), faceZoom, shakeX, shakeY + faceRiseY);
            if (nextImg && nextImg !== baseImg && fFrac > 0.02) {
              drawCoverZoom(
                nextImg,
                faceBlend * (1 - sentinelBlend) * fFrac,
                faceZoom,
                shakeX,
                shakeY + faceRiseY
              );
            }
          }

          if (!reduced.matches) {
            ctx.save();
            ctx.globalCompositeOperation = "screen";
            const aura = Math.sin(faceBlend * Math.PI) * 0.24 + 0.12 * (1 - sentinelBlend);
            const g = ctx.createRadialGradient(
              cssW * 0.5,
              cssH * 0.85,
              0,
              cssW * 0.5,
              cssH * 0.55,
              cssW * 0.65
            );
            g.addColorStop(0, `rgba(16, 185, 129, ${(aura * faceBlend).toFixed(3)})`);
            g.addColorStop(1, "rgba(16, 185, 129, 0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, cssW, cssH);
            ctx.restore();
          }
        }

        if (surgeBlend > 0.05 && sentinelBlend < 0.95 && !reduced.matches) {
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          const emberAlpha = surgeBlend * (1 - sentinelBlend) * 0.88;
          for (let i = 0; i < sparks.length; i += 1) {
            const s = sparks[i];
            const age = (t * 0.44 + s.phase) % 1;
            const px = (s.x + s.vx * age * 4 + Math.sin(t * 2.1 + s.phase) * 0.016) * cssW;
            const py = (s.y + s.vy * age * 2.3) * cssH;
            const fade = Math.sin(age * Math.PI) * emberAlpha;
            if (fade <= 0.02) continue;
            ctx.fillStyle =
              i % 3 === 0
                ? `rgba(209, 250, 229, ${fade.toFixed(3)})`
                : `rgba(52, 211, 153, ${fade.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (sentinelBlend > 0.01) {
          const sFloat = sentinelLocal * (sentinelCount - 1);
          const sBase = Math.floor(sFloat);
          const sNext = Math.min(sentinelCount - 1, sBase + 1);
          const sFrac = sFloat - sBase;
          const baseImg = findNearest(sentinels, sentinelLoaded, sBase);
          const nextImg = sentinelLoaded[sNext] ? sentinels[sNext] : null;
          if (baseImg) {
            drawCoverZoom(baseImg, sentinelBlend, 1.03);
            if (nextImg && nextImg !== baseImg && sFrac > 0.02) {
              drawCoverZoom(nextImg, sentinelBlend * sFrac, 1.03);
            }
          }
        }

        ctx.globalAlpha = 1;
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
  }, [getProgress]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={`block h-full w-full ${className}`}
    />
  );
}
