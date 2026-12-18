"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { buildDirector, type DirectorHandle } from "@/lib/buildDirector";
import { scrollRig, VIEW } from "@/lib/scrollRig";
import { MarvelIntroPreloader } from "./chrome/MarvelIntroPreloader";
import { TopNavAndReelHUD } from "./chrome/TopNavAndReelHUD";
import { HeroSection } from "./sections/HeroSection";
import { CurtainWipeSection } from "./sections/CurtainWipeSection";
import { CharacterOrbitSection } from "./sections/CharacterOrbitSection";
import { KineticBeatsSection } from "./sections/KineticBeatsSection";
import { CinematicTimelineSection } from "./sections/CinematicTimelineSection";
import { PortalClimaxSection, RoadToDoomsdaySection } from "./sections/RoadAndClimaxSection";

gsap.registerPlugin(ScrollTrigger);

const DoomCanvas = dynamic(
  () => import("./canvas/DoomCanvas").then((mod) => mod.DoomCanvas),
  { ssr: false }
);

export function DoomsdayExperience(): React.ReactElement {
  const probeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const heroRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLElement>(null);
  const spotlightsRef = useRef<HTMLElement>(null);
  const beatRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timelineRef = useRef<HTMLElement>(null);
  const roadRef = useRef<HTMLElement>(null);
  const climaxRef = useRef<HTMLElement>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const reelTweenRef = useRef<gsap.core.Tween | null>(null);

  const [isCleanFrame, setIsCleanFrame] = useState(false);

  const stopAutoScroll = useCallback((): void => {
    if (reelTweenRef.current) {
      reelTweenRef.current.kill();
      reelTweenRef.current = null;
    }
  }, []);

  const startAutoScroll = useCallback(
    (durationSec: number): void => {
      stopAutoScroll();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - VIEW.height);
      const startY = VIEW.y > maxScroll * 0.85 ? 0 : VIEW.y;
      if (startY === 0) {
        window.scrollTo(0, 0);
        lenisRef.current?.scrollTo(0, { immediate: true });
      }
      const remainingFrac = Math.max(0.15, (maxScroll - startY) / maxScroll);
      const driver = { y: startY };

      reelTweenRef.current = gsap.to(driver, {
        y: maxScroll,
        duration: durationSec * remainingFrac,
        ease: "power1.inOut",
        onUpdate: () => {
          window.scrollTo(0, driver.y);
          VIEW.y = driver.y;
          ScrollTrigger.update();
        },
        onComplete: () => {
          reelTweenRef.current = null;
        },
      });
    },
    [stopAutoScroll]
  );

  const navigateAnchor = useCallback(
    (id: string): void => {
      stopAutoScroll();
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: 0, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [stopAutoScroll]
  );

  useEffect(() => {
    document.documentElement.classList.toggle("reel-clean-chrome", isCleanFrame);
    return () => {
      document.documentElement.classList.remove("reel-clean-chrome");
    };
  }, [isCleanFrame]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        if (reelTweenRef.current) {
          stopAutoScroll();
        } else {
          startAutoScroll(18);
        }
      } else if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        if (reelTweenRef.current) {
          stopAutoScroll();
        } else {
          startAutoScroll(32);
        }
      } else if (e.key === "h" || e.key === "H") {
        e.preventDefault();
        setIsCleanFrame((prev) => !prev);
      } else if (e.key === " " && reelTweenRef.current) {
        e.preventDefault();
        stopAutoScroll();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [startAutoScroll, stopAutoScroll]);

  useEffect(() => {
    const measureViewport = (): void => {
      const probeHeight = probeRef.current?.getBoundingClientRect().height;
      VIEW.height = probeHeight && probeHeight > 0 ? probeHeight : window.innerHeight;
      VIEW.width = window.innerWidth;
      VIEW.y = window.scrollY;
    };

    measureViewport();

    const lenis = new Lenis({
      lerp: 0.055,
      wheelMultiplier: 0.65,
      touchMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll }) => {
      VIEW.y = scroll;
      ScrollTrigger.update();
    });

    const cancelOnManualInput = (): void => {
      if (reelTweenRef.current) stopAutoScroll();
    };
    window.addEventListener("wheel", cancelOnManualInput, { passive: true });
    window.addEventListener("touchstart", cancelOnManualInput, { passive: true });

    let director: DirectorHandle | null = null;
    const rebuild = (): void => {
      director?.destroy();
      measureViewport();
      director = buildDirector({
        hero: heroRef.current,
        curtain: curtainRef.current,
        orbit: orbitRef.current,
        beats: beatRefs.current,
        timeline: timelineRef.current,
        road: roadRef.current,
        climax: climaxRef.current,
      });
      ScrollTrigger.refresh();
    };

    rebuild();
    document.fonts.ready.then(rebuild);

    let resizeTimer = 0;
    let lastWidth = VIEW.width;
    const onResize = (): void => {
      const nextWidth = window.innerWidth;
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (isTouch && nextWidth === lastWidth) return;
      lastWidth = nextWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuild, 180);
    };
    window.addEventListener("resize", onResize);

    const onPointerMove = (e: PointerEvent): void => {
      scrollRig.pointerX = (e.clientX / Math.max(1, VIEW.width)) * 2 - 1;
      scrollRig.pointerY = (e.clientY / Math.max(1, VIEW.height)) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const visibleSkewEls = new Set<HTMLElement>();
    const skewObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) visibleSkewEls.add(el);
          else visibleSkewEls.delete(el);
        }
      },
      { rootMargin: "25% 0px" }
    );
    document.querySelectorAll<HTMLElement>(".vel-skew").forEach((el) => {
      skewObserver.observe(el);
    });

    let lastY = VIEW.y;
    let currentSkew = 0;
    let appliedSkew = 0;
    const onTick = (time: number, deltaMs: number): void => {
      lenis.raf(time * 1000);
      const dt = Math.max(0.004, Math.min(0.05, deltaMs / 1000));
      const instantVel = (VIEW.y - lastY) / dt;
      lastY = VIEW.y;
      scrollRig.vel += (instantVel - scrollRig.vel) * (1 - Math.exp(-10 * dt));
      if (Math.abs(scrollRig.vel) < 0.5) scrollRig.vel = 0;

      const targetSkew = Math.max(-2.0, Math.min(2.0, scrollRig.vel * -0.0011));
      currentSkew += (targetSkew - currentSkew) * (1 - Math.exp(-8 * dt));
      if (Math.abs(currentSkew) < 0.02) currentSkew = 0;
      if (Math.abs(currentSkew - appliedSkew) > 0.03) {
        appliedSkew = currentSkew;
        const val = `${currentSkew.toFixed(2)}deg`;
        visibleSkewEls.forEach((el) => {
          el.style.setProperty("--vskew", val);
        });
      }

      if (progressRef.current) {
        const pct = Math.max(0, Math.min(1, VIEW.y / Math.max(1, VIEW.maxScroll)));
        progressRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
    };

    gsap.ticker.add(onTick, false, true);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.clearTimeout(resizeTimer);
      skewObserver.disconnect();
      gsap.ticker.remove(onTick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("wheel", cancelOnManualInput);
      window.removeEventListener("touchstart", cancelOnManualInput);
      director?.destroy();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [stopAutoScroll]);

  return (
    <div className="relative min-h-screen bg-[#030507] text-[#e8eef2]">
      <div
        ref={probeRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 h-[100svh] w-0 invisible"
      />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[#030507]" aria-hidden="true">
        <div className="film-grain absolute inset-0" />
      </div>

      <DoomCanvas />

      <MarvelIntroPreloader onComplete={() => undefined} />

      <TopNavAndReelHUD
        onNavigateAnchor={navigateAnchor}
        isCleanFrame={isCleanFrame}
        scrollProgressRef={progressRef}
      />

      <main>
        <HeroSection ref={heroRef} />

        <CurtainWipeSection ref={curtainRef} />

        <CharacterOrbitSection ref={orbitRef} />

        <KineticBeatsSection ref={spotlightsRef} beatRefs={beatRefs} />

        <CinematicTimelineSection ref={timelineRef} />

        <RoadToDoomsdaySection ref={roadRef} />

        <PortalClimaxSection ref={climaxRef} onNavigateAnchor={navigateAnchor} />
      </main>
    </div>
  );
}
