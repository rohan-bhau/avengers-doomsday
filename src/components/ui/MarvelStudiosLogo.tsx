interface MarvelStudiosLogoProps {
  variant?: "nav" | "intro";
  className?: string;
}

export function MarvelStudiosLogo({
  variant = "nav",
  className = "",
}: MarvelStudiosLogoProps): React.ReactElement {
  const isIntro = variant === "intro";

  return (
    <svg
      viewBox="0 0 340 66"
      className={
        isIntro
          ? `h-14 sm:h-20 lg:h-24 w-auto ${className}`
          : `h-6 sm:h-7 w-auto ${className}`
      }
      role="img"
      aria-label="Marvel Studios"
    >
      <defs>
        <linearGradient id={`ms-red-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f01e26" />
          <stop offset="55%" stopColor="#ec1d24" />
          <stop offset="100%" stopColor="#b81218" />
        </linearGradient>
        <linearGradient id={`ms-silver-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="52%" stopColor="#dbe3ea" />
          <stop offset="100%" stopColor="#9aa7b4" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="4"
        width="164"
        height="58"
        fill={`url(#ms-red-${variant})`}
      />

      <text
        x="84"
        y="53"
        textAnchor="middle"
        fontFamily="var(--font-display), 'Barlow Condensed', Impact, sans-serif"
        fontWeight="800"
        fontSize="60"
        letterSpacing="-1.2"
        textLength="150"
        lengthAdjust="spacingAndGlyphs"
        fill="#ffffff"
      >
        MARVEL
      </text>

      <rect x="176" y="4" width="160" height="3" fill={`url(#ms-silver-${variant})`} />
      <text
        x="256"
        y="49"
        textAnchor="middle"
        fontFamily="var(--font-display), 'Barlow Condensed', sans-serif"
        fontWeight="700"
        fontSize="44"
        letterSpacing="5.5"
        textLength="154"
        lengthAdjust="spacingAndGlyphs"
        fill={`url(#ms-silver-${variant})`}
      >
        STUDIOS
      </text>
      <rect x="176" y="59" width="160" height="3" fill={`url(#ms-silver-${variant})`} />
    </svg>
  );
}
