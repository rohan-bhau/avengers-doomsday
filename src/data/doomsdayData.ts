import type { McuFranchiseStyle } from "@/components/ui/McuMovieLogos";

export interface FrameSequenceSpec {
  dir: string;
  frames: number;
}

export interface CurtainScene {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  caption: string;
  accentHex: string;
  seq: FrameSequenceSpec;
}

export interface OrbitCharacter {
  slug: string;
  name: string;
  alias: string;
  faction: string;
  description: string;
  accentHex: string;
  clipSrc: string;
  posterSrc: string;
}

export interface KineticBeat {
  id: string;
  layout: "spotlight-right" | "cosmic-center" | "spotlight-left";
  eyebrow: string;
  titleLines: string[];
  subtitle: string;
  caption: string;
  accentHex: string;
  titleGlow: string;
  seq: FrameSequenceSpec;
}

export interface TimelinePanel {
  id: string;
  index: string;
  label: string;
  title: string;
  seq: FrameSequenceSpec;
}

export interface SagaMilestone {
  id: string;
  year: string;
  phaseBanner?: string;
  franchise: McuFranchiseStyle;
  logoMain: string;
  logoSub?: string;
  logoNumeral?: string;
  accentHex: string;
  glowHex: string;
  side: "left" | "right";
  isClimax?: boolean;
}

export const FRAME_SEQUENCES = {
  doomHero: { dir: "/frames/doom-hero", frames: 46 },
  doomGround: { dir: "/frames/doom-ground", frames: 106 },
  doomThrone: { dir: "/frames/doom-throne", frames: 68 },
  doomEyes: { dir: "/frames/doom-eyes", frames: 38 },
  doomSorcery: { dir: "/frames/doom-sorcery", frames: 53 },
  doomWalk: { dir: "/frames/doom-walk", frames: 46 },
  loki: { dir: "/frames/loki", frames: 50 },
  wakandaF4: { dir: "/frames/wakanda-f4", frames: 63 },
  assemble: { dir: "/frames/assemble", frames: 85 },
  cyclops: { dir: "/frames/cyclops", frames: 45 },
  thorFray: { dir: "/frames/thor-fray", frames: 99 },
  steveMjolnir: { dir: "/frames/steve-mjolnir", frames: 129 },
  doomLegion: { dir: "/frames/doom-legion", frames: 65 },
  portalClimax: { dir: "/frames/portal-climax", frames: 96 },
} as const;

export const CURTAIN_SCENES: CurtainScene[] = [
  {
    id: "earth-shatters",
    indexLabel: "01 / 05",
    eyebrow: "ACT II · THE BREACH IGNITES",
    title: "THE EARTH SHATTERS",
    subtitle: "Emerald Fire Awakens the Legion",
    caption:
      "One armored hand strikes the scorched earth — unleashing a Latverian shockwave that wakes giants from the ash.",
    accentHex: "#10b981",
    seq: FRAME_SEQUENCES.doomGround,
  },
  {
    id: "latveria",
    indexLabel: "02 / 05",
    eyebrow: "ACT II · LATVERIA SANCTUM",
    title: "THE SOVEREIGN THRONE",
    subtitle: "Monarch of Colliding Realities",
    caption:
      "Beneath emerald cathedral shafts where timelines intersect, Victor von Doom claims dominion over a dying multiverse.",
    accentHex: "#34d399",
    seq: FRAME_SEQUENCES.doomThrone,
  },
  {
    id: "iron-gaze",
    indexLabel: "03 / 05",
    eyebrow: "ACT II · BEHIND THE STEEL",
    title: "THE MASK AWAKENS",
    subtitle: "Riveted Iron. Familiar Eyes.",
    caption:
      "Forged in shadow and scarred across realities, the gaze behind the steel remembers everything.",
    accentHex: "#6ee7b7",
    seq: FRAME_SEQUENCES.doomEyes,
  },
  {
    id: "loki",
    indexLabel: "04 / 05",
    eyebrow: "ACT II · THE GOLDEN LOOM",
    title: "LOKI & THE BRANCHES",
    subtitle: "Guardian of Infinite Timelines",
    caption:
      "Every sacred strand trembles as colliding worlds pull the multiverse past its breaking point.",
    accentHex: "#f59e0b",
    seq: FRAME_SEQUENCES.loki,
  },
  {
    id: "wakanda-f4",
    indexLabel: "05 / 05",
    eyebrow: "ACT II · EARTH-616 × EARTH-828",
    title: "WAKANDA & THE FOUR",
    subtitle: "First Contact Across the Breach",
    caption:
      "Across a bleached incursion wasteland, Shuri and the Wakandan guard meet travelers carrying Doom's warning.",
    accentHex: "#38bdf8",
    seq: FRAME_SEQUENCES.wakandaF4,
  },
];

export const ORBIT_CHARACTERS: OrbitCharacter[] = [
  {
    slug: "doom",
    name: "Doctor Doom",
    alias: "Victor von Doom",
    faction: "Sovereign of Latveria",
    description:
      "The iron-willed sovereign of Latveria — master of science and sorcery, bending every reality to his design.",
    accentHex: "#10b981",
    clipSrc: "/clips/doom-sovereign.mp4",
    posterSrc: "/clips/doom-sovereign.jpg",
  },
  {
    slug: "thor",
    name: "Thor",
    alias: "God of Thunder",
    faction: "Asgard",
    description:
      "Summoning sky-splitting storm lightning across collapsing realms to confront Doom head-on.",
    accentHex: "#38bdf8",
    clipSrc: "/clips/thor-clash.mp4",
    posterSrc: "/clips/thor-clash.jpg",
  },
  {
    slug: "cyclops",
    name: "Cyclops",
    alias: "Scott Summers",
    faction: "Leader of the X-Men",
    description:
      "Field leader of the X-Men, unleashing devastating optic force with unshakable discipline and resolve.",
    accentHex: "#f97316",
    clipSrc: "/clips/cyclops-blast.mp4",
    posterSrc: "/clips/cyclops-blast.jpg",
  },
  {
    slug: "steve-rogers",
    name: "Steve Rogers",
    alias: "The First Avenger",
    faction: "Avengers",
    description:
      "Returning when the multiverse stands at the edge — calling Mjolnir across the hall to stand with Thor once more.",
    accentHex: "#67e8f9",
    clipSrc: "/clips/steve-return.mp4",
    posterSrc: "/clips/steve-return.jpg",
  },
  {
    slug: "black-panther",
    name: "Black Panther",
    alias: "Shuri",
    faction: "Kingdom of Wakanda",
    description:
      "Wakanda's fearless protector, striking with the speed, precision, and fury of the panther goddess.",
    accentHex: "#c084fc",
    clipSrc: "/clips/blackpanther.mp4",
    posterSrc: "/clips/blackpanther.jpg",
  },
  {
    slug: "fantastic-four",
    name: "Fantastic Four",
    alias: "Reed, Sue, Johnny & Ben",
    faction: "Earth-828",
    description:
      "Explorers from beyond the breach carrying the warning that Victor von Doom cannot be stopped alone.",
    accentHex: "#60a5fa",
    clipSrc: "/clips/wakanda-f4.mp4",
    posterSrc: "/clips/wakanda-f4.jpg",
  },
];

export const KINETIC_BEATS: KineticBeat[] = [
  {
    id: "cyclops-beat",
    layout: "spotlight-right",
    eyebrow: "LEADER OF THE X-MEN",
    titleLines: ["CYCLOPS"],
    subtitle: "No Mutant Falls Today",
    caption:
      "Visor torn away amidst burning wreckage, Scott Summers unleashes a sky-splitting optic storm against the coming dark.",
    accentHex: "#fb923c",
    titleGlow: "rgba(249, 115, 22, 0.42)",
    seq: FRAME_SEQUENCES.cyclops,
  },
  {
    id: "thor-beat",
    layout: "cosmic-center",
    eyebrow: "ASGARD ANSWERS THE CALL",
    titleLines: ["THOR ENTERS", "THE FRAY"],
    subtitle: "Thunder Against Latverian Iron",
    caption:
      "Colossal blue lightning tears open the storm horizon as Stormbreaker collides head-on with Doctor Doom.",
    accentHex: "#67e8f9",
    titleGlow: "rgba(56, 189, 248, 0.5)",
    seq: FRAME_SEQUENCES.thorFray,
  },
  {
    id: "doom-sorcery-beat",
    layout: "spotlight-left",
    eyebrow: "SCIENCE & ARCANE DOMINION",
    titleLines: ["EMERALD", "SOVEREIGNTY"],
    subtitle: "Victor von Doom Unleashed",
    caption:
      "Storm lightning flashes across forged steel before emerald arcane fire erupts from Doom's armored gauntlet.",
    accentHex: "#34d399",
    titleGlow: "rgba(16, 185, 129, 0.5)",
    seq: FRAME_SEQUENCES.doomSorcery,
  },
  {
    id: "steve-mjolnir-beat",
    layout: "cosmic-center",
    eyebrow: "STILL WORTHY · THE FIRST AVENGER RETURNS",
    titleLines: ["MJOLNIR", "ANSWERS"],
    subtitle: "Steve Rogers & Thor Reunite",
    caption:
      "Across a quiet corridor before the final war, Steve Rogers raises a hand — and Thor's hammer flies straight home.",
    accentHex: "#6ee7b7",
    titleGlow: "rgba(52, 211, 153, 0.48)",
    seq: FRAME_SEQUENCES.steveMjolnir,
  },
  {
    id: "doom-legion-beat",
    layout: "cosmic-center",
    eyebrow: "THE ARCHITECT OF INCURSION",
    titleLines: ["ALL WORLDS.", "ONE DOOM."],
    subtitle: "Legions Beneath a Dying Sun",
    caption:
      "Flanked by towering Sentinels against a burning sky, Doctor Doom spreads his arms as realities collapse inward.",
    accentHex: "#34d399",
    titleGlow: "rgba(16, 185, 129, 0.48)",
    seq: FRAME_SEQUENCES.doomLegion,
  },
];

export const TIMELINE_PANELS: TimelinePanel[] = [
  {
    id: "panel-assemble",
    index: "01",
    label: "THE MULTIVERSE CHARGE",
    title: "EVERY UNIVERSE ANSWERS",
    seq: FRAME_SEQUENCES.assemble,
  },
  {
    id: "panel-ground",
    index: "02",
    label: "LATVERIAN SHOCKWAVE",
    title: "THE EARTH SHATTERS",
    seq: FRAME_SEQUENCES.doomGround,
  },
  {
    id: "panel-mjolnir",
    index: "03",
    label: "THE FIRST AVENGER",
    title: "STEVE LIFTS MJOLNIR",
    seq: FRAME_SEQUENCES.steveMjolnir,
  },
  {
    id: "panel-sorcery",
    index: "04",
    label: "ARCANE DOMINION",
    title: "EMERALD GAUNTLET",
    seq: FRAME_SEQUENCES.doomSorcery,
  },
  {
    id: "panel-thor",
    index: "05",
    label: "ASGARDIAN STORM",
    title: "LIGHTNING MEETS IRON",
    seq: FRAME_SEQUENCES.thorFray,
  },
  {
    id: "panel-cyclops",
    index: "06",
    label: "MUTANTKIND",
    title: "SCORCHED SKY",
    seq: FRAME_SEQUENCES.cyclops,
  },
];

export const SAGA_MILESTONES: SagaMilestone[] = [
  {
    id: "iron-man",
    year: "2008",
    phaseBanner: "PHASE I · THE INFINITY SAGA BEGINS",
    franchise: "iron-man",
    logoMain: "IRON MAN",
    accentHex: "#f59e0b",
    glowHex: "rgba(245, 158, 11, 0.55)",
    side: "right",
  },
  {
    id: "hulk",
    year: "2008",
    franchise: "hulk",
    logoMain: "HULK",
    logoSub: "THE INCREDIBLE",
    accentHex: "#4ade80",
    glowHex: "rgba(74, 222, 128, 0.5)",
    side: "left",
  },
  {
    id: "iron-man-2",
    year: "2010",
    franchise: "iron-man",
    logoMain: "IRON MAN",
    logoNumeral: "2",
    accentHex: "#f97316",
    glowHex: "rgba(249, 115, 22, 0.55)",
    side: "right",
  },
  {
    id: "thor",
    year: "2011",
    franchise: "thor",
    logoMain: "THOR",
    accentHex: "#38bdf8",
    glowHex: "rgba(56, 189, 248, 0.55)",
    side: "left",
  },
  {
    id: "captain-america",
    year: "2011",
    franchise: "captain-america",
    logoMain: "CAPTAIN AMERICA",
    logoSub: "THE FIRST AVENGER",
    accentHex: "#60a5fa",
    glowHex: "rgba(96, 165, 250, 0.55)",
    side: "right",
  },
  {
    id: "avengers",
    year: "2012",
    franchise: "avengers",
    logoMain: "AVENGERS",
    accentHex: "#e2e8f0",
    glowHex: "rgba(226, 232, 240, 0.5)",
    side: "left",
  },
  {
    id: "iron-man-3",
    year: "2013",
    phaseBanner: "PHASE II",
    franchise: "iron-man",
    logoMain: "IRON MAN",
    logoNumeral: "3",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.55)",
    side: "right",
  },
  {
    id: "thor-dark-world",
    year: "2013",
    franchise: "thor",
    logoMain: "THOR",
    logoSub: "THE DARK WORLD",
    accentHex: "#7dd3fc",
    glowHex: "rgba(125, 211, 252, 0.5)",
    side: "left",
  },
  {
    id: "winter-soldier",
    year: "2014",
    franchise: "captain-america",
    logoMain: "CAPTAIN AMERICA",
    logoSub: "THE WINTER SOLDIER",
    accentHex: "#93c5fd",
    glowHex: "rgba(147, 197, 253, 0.52)",
    side: "right",
  },
  {
    id: "guardians-1",
    year: "2014",
    franchise: "guardians",
    logoMain: "GUARDIANS",
    logoSub: "OF THE GALAXY",
    accentHex: "#fbbf24",
    glowHex: "rgba(251, 191, 36, 0.55)",
    side: "left",
  },
  {
    id: "age-of-ultron",
    year: "2015",
    franchise: "avengers",
    logoMain: "AVENGERS",
    logoSub: "AGE OF ULTRON",
    accentHex: "#f87171",
    glowHex: "rgba(248, 113, 113, 0.52)",
    side: "right",
  },
  {
    id: "ant-man",
    year: "2015",
    franchise: "ant-man",
    logoMain: "ANT-MAN",
    accentHex: "#f43f5e",
    glowHex: "rgba(244, 63, 94, 0.55)",
    side: "left",
  },
  {
    id: "civil-war",
    year: "2016",
    phaseBanner: "PHASE III",
    franchise: "captain-america",
    logoMain: "CAPTAIN AMERICA",
    logoSub: "CIVIL WAR",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.52)",
    side: "right",
  },
  {
    id: "doctor-strange",
    year: "2016",
    franchise: "doctor-strange",
    logoMain: "DOCTOR STRANGE",
    accentHex: "#f59e0b",
    glowHex: "rgba(245, 158, 11, 0.55)",
    side: "left",
  },
  {
    id: "guardians-2",
    year: "2017",
    franchise: "guardians",
    logoMain: "GUARDIANS",
    logoSub: "OF THE GALAXY VOL. 2",
    accentHex: "#fb923c",
    glowHex: "rgba(251, 146, 60, 0.55)",
    side: "right",
  },
  {
    id: "spider-man-homecoming",
    year: "2017",
    franchise: "spider-man",
    logoMain: "SPIDER-MAN",
    logoSub: "HOMECOMING",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.55)",
    side: "left",
  },
  {
    id: "thor-ragnarok",
    year: "2017",
    franchise: "thor",
    logoMain: "THOR",
    logoSub: "RAGNAROK",
    accentHex: "#facc15",
    glowHex: "rgba(250, 204, 21, 0.55)",
    side: "right",
  },
  {
    id: "black-panther",
    year: "2018",
    franchise: "black-panther",
    logoMain: "BLACK PANTHER",
    accentHex: "#c084fc",
    glowHex: "rgba(192, 132, 252, 0.55)",
    side: "left",
  },
  {
    id: "infinity-war",
    year: "2018",
    franchise: "avengers",
    logoMain: "AVENGERS",
    logoSub: "INFINITY WAR",
    accentHex: "#f59e0b",
    glowHex: "rgba(245, 158, 11, 0.6)",
    side: "right",
  },
  {
    id: "ant-man-wasp",
    year: "2018",
    franchise: "ant-man",
    logoMain: "ANT-MAN",
    logoSub: "AND THE WASP",
    accentHex: "#fbbf24",
    glowHex: "rgba(251, 191, 36, 0.52)",
    side: "left",
  },
  {
    id: "captain-marvel",
    year: "2019",
    franchise: "captain-marvel",
    logoMain: "CAPTAIN MARVEL",
    accentHex: "#f59e0b",
    glowHex: "rgba(245, 158, 11, 0.55)",
    side: "right",
  },
  {
    id: "endgame",
    year: "2019",
    franchise: "avengers",
    logoMain: "AVENGERS",
    logoSub: "ENDGAME",
    accentHex: "#a78bfa",
    glowHex: "rgba(167, 139, 250, 0.62)",
    side: "left",
  },
  {
    id: "spider-man-ffh",
    year: "2019",
    franchise: "spider-man",
    logoMain: "SPIDER-MAN",
    logoSub: "FAR FROM HOME",
    accentHex: "#60a5fa",
    glowHex: "rgba(96, 165, 250, 0.55)",
    side: "right",
  },
  {
    id: "black-widow",
    year: "2021",
    phaseBanner: "PHASE IV · THE MULTIVERSE SAGA",
    franchise: "black-widow",
    logoMain: "BLACK WIDOW",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.52)",
    side: "left",
  },
  {
    id: "shang-chi",
    year: "2021",
    franchise: "shang-chi",
    logoMain: "SHANG-CHI",
    logoSub: "LEGEND OF THE TEN RINGS",
    accentHex: "#f59e0b",
    glowHex: "rgba(245, 158, 11, 0.55)",
    side: "right",
  },
  {
    id: "eternals",
    year: "2021",
    franchise: "eternals",
    logoMain: "ETERNALS",
    accentHex: "#eab308",
    glowHex: "rgba(234, 179, 8, 0.52)",
    side: "left",
  },
  {
    id: "spider-man-nwh",
    year: "2021",
    franchise: "spider-man",
    logoMain: "SPIDER-MAN",
    logoSub: "NO WAY HOME",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.58)",
    side: "right",
  },
  {
    id: "multiverse-of-madness",
    year: "2022",
    franchise: "doctor-strange",
    logoMain: "DOCTOR STRANGE",
    logoSub: "IN THE MULTIVERSE OF MADNESS",
    accentHex: "#f97316",
    glowHex: "rgba(249, 115, 22, 0.55)",
    side: "left",
  },
  {
    id: "thor-love-thunder",
    year: "2022",
    franchise: "thor",
    logoMain: "THOR",
    logoSub: "LOVE AND THUNDER",
    accentHex: "#f472b6",
    glowHex: "rgba(244, 114, 182, 0.52)",
    side: "right",
  },
  {
    id: "wakanda-forever",
    year: "2022",
    franchise: "black-panther",
    logoMain: "BLACK PANTHER",
    logoSub: "WAKANDA FOREVER",
    accentHex: "#c084fc",
    glowHex: "rgba(192, 132, 252, 0.58)",
    side: "left",
  },
  {
    id: "quantumania",
    year: "2023",
    phaseBanner: "PHASE V",
    franchise: "ant-man",
    logoMain: "ANT-MAN",
    logoSub: "QUANTUMANIA",
    accentHex: "#a855f7",
    glowHex: "rgba(168, 85, 247, 0.52)",
    side: "right",
  },
  {
    id: "guardians-3",
    year: "2023",
    franchise: "guardians",
    logoMain: "GUARDIANS",
    logoSub: "OF THE GALAXY VOL. 3",
    accentHex: "#fbbf24",
    glowHex: "rgba(251, 191, 36, 0.55)",
    side: "left",
  },
  {
    id: "the-marvels",
    year: "2023",
    franchise: "captain-marvel",
    logoMain: "THE MARVELS",
    accentHex: "#fb923c",
    glowHex: "rgba(251, 146, 60, 0.52)",
    side: "right",
  },
  {
    id: "deadpool-wolverine",
    year: "2024",
    franchise: "deadpool-wolverine",
    logoMain: "DEADPOOL & WOLVERINE",
    accentHex: "#facc15",
    glowHex: "rgba(250, 204, 21, 0.58)",
    side: "left",
  },
  {
    id: "brave-new-world",
    year: "2025",
    franchise: "captain-america",
    logoMain: "CAPTAIN AMERICA",
    logoSub: "BRAVE NEW WORLD",
    accentHex: "#60a5fa",
    glowHex: "rgba(96, 165, 250, 0.55)",
    side: "right",
  },
  {
    id: "thunderbolts",
    year: "2025",
    franchise: "thunderbolts",
    logoMain: "THUNDERBOLTS*",
    accentHex: "#fde047",
    glowHex: "rgba(253, 224, 71, 0.55)",
    side: "left",
  },
  {
    id: "fantastic-four",
    year: "2025",
    phaseBanner: "PHASE VI · THE INCURSION",
    franchise: "fantastic-four",
    logoMain: "FANTASTIC FOUR",
    logoSub: "FIRST STEPS",
    accentHex: "#38bdf8",
    glowHex: "rgba(56, 189, 248, 0.6)",
    side: "right",
  },
  {
    id: "spider-man-bnd",
    year: "2026",
    franchise: "spider-man",
    logoMain: "SPIDER-MAN",
    logoSub: "BRAND NEW DAY",
    accentHex: "#ef4444",
    glowHex: "rgba(239, 68, 68, 0.58)",
    side: "left",
  },
  {
    id: "doomsday",
    year: "2026",
    franchise: "doomsday",
    logoMain: "AVENGERS: DOOMSDAY",
    accentHex: "#10b981",
    glowHex: "rgba(16, 185, 129, 0.78)",
    side: "right",
    isClimax: true,
  },
];
