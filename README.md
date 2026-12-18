# Avengers: Doomsday

Scroll-driven 3D web experience built with Next.js, TypeScript, Three.js, GSAP ScrollTrigger, and Lenis.

## Overview

A single-page scroll-choreographed showcase structured into seven acts driven by a unified pixel-unit GSAP timeline and mutable scroll rig:

- **Opening Sequence:** Multi-beat preloader transitioning from a 3D comic-page flipbook to a vector Marvel Studios title lockup.
- **Act I — Victor von Doom:** 360vh scroll-scrubbed cathedral walk with sub-frame cross-blending and pointer-reactive parallax.
- **Act II — Multiverse Chapters:** Five full-bleed curtain-wipe scenes opening with a three-stage `THE EARTH SHATTERS` canvas sequence (gauntlet impact shockwave, storm-lit Doctor Doom reveal, rising Sentinels).
- **Act III — 3D Character Orbit:** Six looping video panels orbiting a depth-displaced WebGL Doctor Doom centerpiece across real z-index depth layers (`z-15`/`z-13` in front, `z-6` behind the `z-10` transparent canvas).
- **Act IV — Character Spotlights:** Five full-bleed scroll-scrubbed scenes (`Cyclops`, `Thor`, `Emerald Sovereignty`, `Mjolnir Answers`, `All Worlds. One Doom.`) paired with per-scene 60fps canvas VFX (camera tremor, optical flares, lightning arcs, shockwave rings, embers).
- **Act V — The Cinematic Timeline:** Horizontal scroll-scrubbed widescreen filmstrip with live progress scrubber.
- **Act VI — The Road to Doomsday:** Complete 39-film chronological MCU saga tree (`2008 Iron Man` through `December 18, 2026 Avengers: Doomsday`) with custom franchise SVG title lockups that light up from grayscale into color on scroll.
- **Act VII — Emerald Portal Climax:** 96-frame volumetric emerald portal reveal into `Avengers: Doomsday` and minimal footer.

## Tech Stack

- Next.js 16 (App Router) & React 19
- TypeScript (strict mode)
- Tailwind CSS 4
- Three.js, `@react-three/fiber`, `@react-three/drei` (custom GLSL shaders)
- GSAP (`ScrollTrigger`) & Lenis smooth scrolling

## Getting Started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

### Scripts

```bash
pnpm dev        # start development server
pnpm typecheck  # run TypeScript type check
pnpm build      # create production build
pnpm start      # run production server
```

### Keyboard Controls

- `R` — toggle 18-second continuous auto-scroll
- `T` — toggle 32-second continuous auto-scroll
- `H` — toggle minimal frameless view (hides navbar and scrollbar)
- `Space` — stop active auto-scroll

## Project Structure

```text
src/
├── app/                   # layout, metadata, fonts, global styles
├── components/
│   ├── canvas/            # fixed Three.js WebGL starfield, portal beam, Doom centerpiece
│   ├── chrome/            # intro preloader and top navigation bar
│   ├── sections/          # seven scroll-choreographed sections
│   ├── ui/                # scroll-scrubbed canvases, VFX overlays, SVG logos, clip player
│   └── DoomsdayExperience.tsx
├── data/                  # scene sequences, character orbit cards, 39-film MCU chronology
└── lib/                   # pixel-unit GSAP director, mutable scroll rig, GLSL shaders
```

## Note

All *Avengers: Doomsday* footage, marks, and characters belong to Marvel Studios. This repository is a personal interactive web development project by [Rohan](https://github.com/rohan-bhau) (`@bhau.code`).
