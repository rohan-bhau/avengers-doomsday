export type McuFranchiseStyle =
  | "iron-man"
  | "hulk"
  | "thor"
  | "captain-america"
  | "avengers"
  | "guardians"
  | "ant-man"
  | "doctor-strange"
  | "spider-man"
  | "black-panther"
  | "captain-marvel"
  | "black-widow"
  | "shang-chi"
  | "eternals"
  | "deadpool-wolverine"
  | "thunderbolts"
  | "fantastic-four"
  | "doomsday";

interface McuMovieLogoProps {
  id: string;
  franchise: McuFranchiseStyle;
  mainText: string;
  subText?: string;
  numeral?: string;
  accentHex: string;
  align: "left" | "right";
}

export function McuMovieLogo({
  id,
  franchise,
  mainText,
  subText,
  numeral,
  accentHex,
  align,
}: McuMovieLogoProps): React.ReactElement {
  const alignClass = align === "right" ? "sm:mr-auto" : "sm:ml-auto";
  const gradId = `mcu-grad-${id}`;

  switch (franchise) {
    case "iron-man":
      return (
        <svg viewBox="0 0 300 62" className={`h-10 sm:h-12 w-auto ${alignClass}`} aria-label={`${mainText}${numeral ? ` ${numeral}` : ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="46%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          <rect x="10" y="7" width="280" height="2.5" fill={`url(#${gradId})`} opacity="0.8" />
          <text
            x={numeral ? "132" : "150"}
            y="45"
            textAnchor="middle"
            fontFamily="var(--font-display), sans-serif"
            fontWeight="800"
            fontSize="42"
            letterSpacing="5"
            fill={`url(#${gradId})`}
            stroke="#7f1d1d"
            strokeWidth="1"
          >
            {mainText}
          </text>
          {numeral && (
            <text
              x="252"
              y="49"
              textAnchor="middle"
              fontFamily="var(--font-display), sans-serif"
              fontWeight="800"
              fontSize="48"
              fill="#fef08a"
              stroke="#b91c1c"
              strokeWidth="1.6"
            >
              {numeral}
            </text>
          )}
          <rect x="10" y="53" width="280" height="2.5" fill={`url(#${gradId})`} opacity="0.8" />
        </svg>
      );

    case "hulk":
      return (
        <svg viewBox="0 0 280 66" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label="The Incredible Hulk">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dcfce7" />
              <stop offset="48%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>
          <text x="140" y="15" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9.5" letterSpacing="5.5" fill="#86efac">
            {subText ?? "THE INCREDIBLE"}
          </text>
          <text x="140" y="56" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="48" letterSpacing="10" fill={`url(#${gradId})`} stroke="#052e16" strokeWidth="1.4">
            {mainText}
          </text>
          <path d="M58 37 L108 31 L136 40 L188 30 L224 38" stroke="#030507" strokeWidth="1.8" fill="none" />
        </svg>
      );

    case "thor":
      return (
        <svg viewBox="0 0 300 68" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText}${subText ? `: ${subText}` : ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="50%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <polygon points="22,28 54,25 54,31" fill={accentHex} opacity="0.85" />
          <polygon points="278,28 246,25 246,31" fill={accentHex} opacity="0.85" />
          <text x="150" y="42" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="42" letterSpacing="10" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="150" y="61" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10.5" letterSpacing="4.5" fill={accentHex}>
              {subText}
            </text>
          )}
        </svg>
      );

    case "captain-america":
      return (
        <svg viewBox="0 0 310 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText}: ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="52%" stopColor="#93c5fd" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <text x="155" y="34" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="34" letterSpacing="4" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          <line x1="22" y1="47" x2="100" y2="47" stroke="#ef4444" strokeWidth="2" />
          <polygon points="155,40 157,45 162,45 158,48 160,53 155,50 150,53 152,48 148,45 153,45" fill="#f8fafc" />
          <line x1="210" y1="47" x2="288" y2="47" stroke="#ef4444" strokeWidth="2" />
          {subText && (
            <text x="155" y="65" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="4" fill="#93c5fd">
              {subText}
            </text>
          )}
        </svg>
      );

    case "avengers":
      return (
        <svg viewBox="0 0 320 74" className={`h-12 sm:h-14 w-auto ${alignClass}`} aria-label={`${mainText}${subText ? `: ${subText}` : ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <path d="M26 48 L44 8 L56 8 L56 48 L48 48 L48 21 L36 48 Z" fill={`url(#${gradId})`} />
          <polygon points="35,34 62,34 57,30 68,36 57,42 62,38 35,38" fill={accentHex} />
          <text x="184" y="44" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="40" letterSpacing="5" fill={`url(#${gradId})`}>
            VENGERS
          </text>
          {subText && (
            <text x="160" y="65" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="17" letterSpacing="6" fill={accentHex}>
              {subText}
            </text>
          )}
        </svg>
      );

    case "guardians":
      return (
        <svg viewBox="0 0 310 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText} ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="48%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <path d="M18 11 L292 11 L276 15 L34 15 Z" fill={`url(#${gradId})`} />
          <text x="155" y="42" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="34" letterSpacing="5" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="155" y="61" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="14" letterSpacing="4.5" fill="#fde68a">
              {subText}
            </text>
          )}
        </svg>
      );

    case "ant-man":
      return (
        <svg viewBox="0 0 300 66" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText} ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="48%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <text x="150" y="38" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="38" letterSpacing="6" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="150" y="58" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="4" fill="#fda4af">
              {subText}
            </text>
          )}
        </svg>
      );

    case "doctor-strange":
      return (
        <svg viewBox="0 0 320 72" className={`h-12 sm:h-14 w-auto ${alignClass}`} aria-label={`${mainText} ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="52%" stopColor={accentHex} />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="34" r="24" fill="none" stroke={accentHex} strokeWidth="1" strokeDasharray="4 3" opacity="0.55" />
          <text x="160" y="38" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="27" letterSpacing="4" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="160" y="61" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9.5" letterSpacing="3.5" fill="#fde68a">
              {subText}
            </text>
          )}
        </svg>
      );

    case "spider-man":
      return (
        <svg viewBox="0 0 310 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText}: ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fecaca" />
              <stop offset="46%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <text x="155" y="39" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="40" letterSpacing="4" fill={`url(#${gradId})`} stroke="#7f1d1d" strokeWidth="1">
            {mainText}
          </text>
          {subText && (
            <text x="155" y="60" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" letterSpacing="5" fill="#93c5fd">
              {subText}
            </text>
          )}
        </svg>
      );

    case "black-panther":
      return (
        <svg viewBox="0 0 320 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText} ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="50%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <polygon points="160,6 168,14 160,22 152,14" fill="#c084fc" opacity="0.85" />
          <text x="160" y="45" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="34" letterSpacing="6" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="160" y="64" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="10" letterSpacing="5" fill="#e9d5ff">
              {subText}
            </text>
          )}
        </svg>
      );

    case "captain-marvel":
      return (
        <svg viewBox="0 0 310 68" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={mainText}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
          </defs>
          <polygon points="155,4 158,12 166,15 158,18 155,26 152,18 144,15 152,12" fill="#fef08a" />
          <text x="155" y="54" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="36" letterSpacing="5" fill={`url(#${gradId})`}>
            {mainText}
          </text>
        </svg>
      );

    case "black-widow":
      return (
        <svg viewBox="0 0 290 64" className={`h-10 sm:h-12 w-auto ${alignClass}`} aria-label={mainText}>
          <polygon points="145,26 153,14 137,14" fill="#dc2626" />
          <polygon points="145,24 153,36 137,36" fill="#dc2626" />
          <text x="145" y="54" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="34" letterSpacing="6" fill="#f8fafc">
            {mainText}
          </text>
        </svg>
      );

    case "shang-chi":
      return (
        <svg viewBox="0 0 320 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label={`${mainText}: ${subText ?? ""}`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="52%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b91c1c" />
            </linearGradient>
          </defs>
          <circle cx="38" cy="34" r="14" fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.85" />
          <circle cx="282" cy="34" r="14" fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.85" />
          <text x="160" y="40" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="38" letterSpacing="6" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          {subText && (
            <text x="160" y="60" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9.5" letterSpacing="3.5" fill="#fde68a">
              {subText}
            </text>
          )}
        </svg>
      );

    case "eternals":
      return (
        <svg viewBox="0 0 280 62" className={`h-10 sm:h-12 w-auto ${alignClass}`} aria-label="Eternals">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <line x1="24" y1="12" x2="256" y2="12" stroke="#eab308" strokeWidth="1" opacity="0.6" />
          <text x="140" y="44" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="34" letterSpacing="10" fill={`url(#${gradId})`}>
            {mainText}
          </text>
          <line x1="24" y1="54" x2="256" y2="54" stroke="#eab308" strokeWidth="1" opacity="0.6" />
        </svg>
      );

    case "deadpool-wolverine":
      return (
        <svg viewBox="0 0 330 70" className={`h-11 sm:h-13 w-auto ${alignClass}`} aria-label="Deadpool & Wolverine">
          <text x="165" y="34" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="36" letterSpacing="5" fill="#ef4444">
            DEADPOOL
          </text>
          <text x="165" y="60" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="28" letterSpacing="6" fill="#facc15">
            &amp; WOLVERINE
          </text>
        </svg>
      );

    case "thunderbolts":
      return (
        <svg viewBox="0 0 310 64" className={`h-10 sm:h-12 w-auto ${alignClass}`} aria-label="Thunderbolts*">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <text x="155" y="45" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="38" letterSpacing="4" fill={`url(#${gradId})`}>
            THUNDERBOLTS*
          </text>
        </svg>
      );

    case "fantastic-four":
      return (
        <svg viewBox="0 0 330 72" className={`h-12 sm:h-14 w-auto ${alignClass}`} aria-label="The Fantastic Four: First Steps">
          <circle cx="34" cy="36" r="23" fill="#0284c7" stroke="#bae6fd" strokeWidth="2.5" />
          <text x="34" y="47" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontWeight="700" fontSize="32" fill="#ffffff">
            4
          </text>
          <text x="198" y="34" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="30" letterSpacing="4" fill="#bae6fd">
            {mainText}
          </text>
          {subText && (
            <text x="198" y="53" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="11" letterSpacing="5" fill="#38bdf8">
              {subText}
            </text>
          )}
        </svg>
      );

    case "doomsday":
      return (
        <svg viewBox="0 0 340 90" className={`h-16 sm:h-20 w-auto ${alignClass}`} aria-label="Avengers: Doomsday">
          <defs>
            <linearGradient id={`${gradId}-s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id={`${gradId}-e`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <text x="170" y="44" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="50" letterSpacing="6" fill={`url(#${gradId}-s)`} stroke="#10b981" strokeWidth="0.9">
            AVENGERS
          </text>
          <text x="170" y="77" textAnchor="middle" fontFamily="var(--font-sovereign), serif" fontWeight="700" fontSize="29" letterSpacing="11" fill={`url(#${gradId}-e)`}>
            DOOMSDAY
          </text>
        </svg>
      );
  }
}
