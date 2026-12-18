export interface CachedView {
  y: number;
  width: number;
  height: number;
  maxScroll: number;
}

export interface ScrollRigState {
  doomScale: number;
  doomRx: number;
  doomRy: number;
  doomOpacity: number;
  emeraldAura: number;
  portalOpen: number;

  heroProgress: number;
  curtainProgress: number;
  orbitActive: number;
  orbitAngle: number;
  beat0Progress: number;
  beat1Progress: number;
  beat2Progress: number;
  beat3Progress: number;
  beat4Progress: number;
  timelineProgress: number;
  spineProgress: number;
  climaxProgress: number;

  vel: number;
  pointerX: number;
  pointerY: number;
  ambientPaused: boolean;
}

export const VIEW: CachedView = {
  y: 0,
  width: 1440,
  height: 900,
  maxScroll: 1,
};

export const scrollRig: ScrollRigState = {
  doomScale: 1,
  doomRx: 0,
  doomRy: 0,
  doomOpacity: 0,
  emeraldAura: 0.35,
  portalOpen: 0,

  heroProgress: 0,
  curtainProgress: 0,
  orbitActive: 0,
  orbitAngle: 0,
  beat0Progress: 0,
  beat1Progress: 0,
  beat2Progress: 0,
  beat3Progress: 0,
  beat4Progress: 0,
  timelineProgress: 0,
  spineProgress: 0,
  climaxProgress: 0,

  vel: 0,
  pointerX: 0,
  pointerY: 0,
  ambientPaused: false,
};

export function resetScrollRig(): void {
  scrollRig.doomScale = 1;
  scrollRig.doomRx = 0;
  scrollRig.doomRy = 0;
  scrollRig.doomOpacity = 0;
  scrollRig.emeraldAura = 0.35;
  scrollRig.portalOpen = 0;
  scrollRig.heroProgress = 0;
  scrollRig.curtainProgress = 0;
  scrollRig.orbitActive = 0;
  scrollRig.orbitAngle = 0;
  scrollRig.beat0Progress = 0;
  scrollRig.beat1Progress = 0;
  scrollRig.beat2Progress = 0;
  scrollRig.beat3Progress = 0;
  scrollRig.beat4Progress = 0;
  scrollRig.timelineProgress = 0;
  scrollRig.spineProgress = 0;
  scrollRig.climaxProgress = 0;
}
