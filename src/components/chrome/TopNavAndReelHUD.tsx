"use client";

import { MarvelStudiosLogo } from "@/components/ui/MarvelStudiosLogo";

interface TopNavAndReelHUDProps {
  onNavigateAnchor: (id: string) => void;
  isCleanFrame: boolean;
  scrollProgressRef: React.RefObject<HTMLDivElement | null>;
}

const NAV_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "multiverse", label: "Multiverse" },
  { id: "orbit", label: "Heroes" },
  { id: "timeline-reel", label: "Scenes" },
  { id: "road", label: "Timeline" },
] as const;

export function TopNavAndReelHUD({
  onNavigateAnchor,
  isCleanFrame,
  scrollProgressRef,
}: TopNavAndReelHUDProps): React.ReactElement {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[1.5px] bg-white/8"
        aria-hidden="true"
      >
        <div
          ref={scrollProgressRef}
          className="h-full w-full origin-left bg-[#34d399]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#030507]/80 via-[#030507]/35 to-transparent transition-opacity duration-300 ${
          isCleanFrame ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-10 lg:px-14">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAnchor("overview");
            }}
            className="flex shrink-0 items-center hover:opacity-90 transition-opacity"
          >
            <MarvelStudiosLogo variant="nav" />
          </a>

          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateAnchor(item.id);
                }}
                className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/65 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#climax"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAnchor("climax");
            }}
            className="rounded-sm bg-[#10b981] px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#030507] transition-colors hover:bg-[#34d399]"
          >
            DEC 18, 2026
          </a>
        </div>
      </header>
    </>
  );
}
