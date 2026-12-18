import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resetScrollRig, scrollRig, VIEW } from "./scrollRig";

gsap.registerPlugin(ScrollTrigger);

export interface SectionRefs {
  hero: HTMLElement | null;
  curtain: HTMLElement | null;
  orbit: HTMLElement | null;
  beats: Array<HTMLDivElement | null>;
  timeline: HTMLElement | null;
  road: HTMLElement | null;
  climax: HTMLElement | null;
}

export interface DirectorHandle {
  timeline: gsap.core.Timeline;
  trigger: ScrollTrigger;
  destroy: () => void;
}

function getDocTop(el: HTMLElement | null, fallback: number): number {
  if (!el) return fallback;
  return el.getBoundingClientRect().top + window.scrollY;
}

function getPin(el: HTMLElement | null, vh: number): number {
  if (!el) return vh;
  return Math.max(vh * 0.45, el.offsetHeight - vh);
}

export function buildDirector(sections: SectionRefs): DirectorHandle {
  const vh = Math.max(VIEW.height, 600);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  VIEW.maxScroll = maxScroll;

  resetScrollRig();

  const heroTop = getDocTop(sections.hero, 0);
  const heroPin = getPin(sections.hero, vh);

  const curtainTop = getDocTop(sections.curtain, heroTop + vh * 2);
  const curtainPin = getPin(sections.curtain, vh);

  const orbitTop = getDocTop(sections.orbit, curtainTop + vh * 4);
  const orbitPin = getPin(sections.orbit, vh);

  const timelineTop = getDocTop(sections.timeline, orbitTop + vh * 8);
  const timelinePin = getPin(sections.timeline, vh);

  const roadTop = getDocTop(sections.road, timelineTop + vh * 3);
  const climaxTop = getDocTop(sections.climax, roadTop + vh * 2);

  const tl = gsap.timeline({ paused: true });

  tl.set(scrollRig, { heroProgress: 0 }, 0);
  tl.set(scrollRig, { climaxProgress: 1 }, maxScroll);

  tl.to(
    scrollRig,
    {
      heroProgress: 1,
      duration: heroPin,
      ease: "none",
    },
    heroTop
  );

  tl.to(
    scrollRig,
    {
      curtainProgress: 1,
      duration: curtainPin,
      ease: "none",
    },
    curtainTop
  );

  tl.to(
    scrollRig,
    {
      orbitActive: 1,
      doomOpacity: 1,
      doomScale: 1,
      doomRy: -0.14,
      emeraldAura: 0.9,
      duration: vh * 0.72,
      ease: "power2.out",
    },
    Math.max(0, orbitTop - vh * 0.52)
  );

  tl.to(
    scrollRig,
    {
      orbitAngle: Math.PI * 2,
      doomRy: 0.16,
      duration: orbitPin,
      ease: "none",
    },
    orbitTop
  );

  const firstBeat = sections.beats[0];
  const exitOrbitAt = firstBeat
    ? Math.max(orbitTop + orbitPin * 0.85, getDocTop(firstBeat, orbitTop + orbitPin) - vh * 0.65)
    : orbitTop + orbitPin;

  tl.to(
    scrollRig,
    {
      orbitActive: 0,
      doomOpacity: 0,
      emeraldAura: 0.25,
      duration: vh * 0.65,
      ease: "power2.in",
    },
    exitOrbitAt
  );

  const beatKeys: Array<
    "beat0Progress" | "beat1Progress" | "beat2Progress" | "beat3Progress" | "beat4Progress"
  > = [
    "beat0Progress",
    "beat1Progress",
    "beat2Progress",
    "beat3Progress",
    "beat4Progress",
  ];
  sections.beats.forEach((beatEl, idx) => {
    const key = beatKeys[idx];
    if (!beatEl || !key) return;
    const bTop = getDocTop(beatEl, orbitTop + orbitPin + idx * vh * 1.95);
    const bPin = getPin(beatEl, vh);
    tl.to(
      scrollRig,
      {
        [key]: 1,
        duration: bPin + vh * 0.45,
        ease: "none",
      },
      Math.max(0, bTop - vh * 0.25)
    );
  });

  tl.to(
    scrollRig,
    {
      timelineProgress: 1,
      duration: timelinePin,
      ease: "none",
    },
    timelineTop
  );

  const roadHeight = sections.road?.offsetHeight ?? vh * 2.2;
  tl.to(
    scrollRig,
    {
      spineProgress: 1,
      duration: Math.max(vh, roadHeight - vh * 0.45),
      ease: "none",
    },
    Math.max(0, roadTop - vh * 0.35)
  );

  tl.to(
    scrollRig,
    {
      climaxProgress: 1,
      portalOpen: 1,
      emeraldAura: 1,
      duration: Math.max(vh, vh * 1.65),
      ease: "none",
    },
    Math.max(0, climaxTop - vh * 0.25)
  );

  const trigger = ScrollTrigger.create({
    start: 0,
    end: maxScroll,
    scrub: true,
    animation: tl,
  });

  return {
    timeline: tl,
    trigger,
    destroy: () => {
      trigger.kill();
      tl.kill();
    },
  };
}
