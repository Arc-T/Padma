import React from "react";

interface PadmaLogoProps {
  variant?: "light-bg" | "dark-bg" | "medallion-only";
  size?: "sm" | "md" | "lg" | "hero";
  showTagline?: boolean;
  className?: string;
}

export function PadmaEmblem({
  variant = "light-bg",
  className = "w-11 h-14",
}: {
  variant?: "light-bg" | "dark-bg";
  className?: string;
}) {
  const isDark = variant === "dark-bg";
  const frameStroke = isDark ? "#D7B872" : "#5D7A52";
  const innerStroke = isDark ? "rgba(215, 184, 114, 0.45)" : "rgba(199, 160, 85, 0.55)";
  const stemFill = isDark ? "#EEDDB4" : "#2D4C2B";
  const petalFill = isDark ? "#D67B8E" : "#8E1F40";
  const accentFill = isDark ? "#C7A055" : "#4E7047";

  return (
    <svg
      viewBox="0 0 88 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer scalloped Persian medallion */}
      <path
        d="M44 4C51 11 63 12 72 19C79 27 81 39 81 54C81 69 79 81 72 89C63 96 51 97 44 104C37 97 25 96 16 89C9 81 7 69 7 54C7 39 9 27 16 19C25 12 37 11 44 4Z"
        stroke={frameStroke}
        strokeWidth="1.8"
        fill={isDark ? "rgba(255,255,255,0.03)" : "rgba(251,247,238,0.85)"}
      />
      <path
        d="M44 9C50 15 60 16 68 22C74 29 76 40 76 54C76 68 74 79 68 86C60 92 50 93 44 99C38 93 28 92 20 86C14 79 12 68 12 54C12 40 14 29 20 22C28 16 38 15 44 9Z"
        stroke={innerStroke}
        strokeWidth="1"
      />
      {/* Top & bottom tiny diamond finials */}
      <circle cx="44" cy="4" r="2.2" fill={petalFill} />
      <circle cx="44" cy="104" r="2.2" fill={petalFill} />
      <circle cx="7" cy="54" r="1.8" fill={accentFill} />
      <circle cx="81" cy="54" r="1.8" fill={accentFill} />

      {/* Graceful botanical calligraphic stem (Padma signature curve) */}
      <path
        d="M46 19C39 27 33 37 35 48C37 58 52 60 51 72C50 81 42 87 35 90C46 89 58 80 58 68C58 55 44 52 43 42C42 33 47 26 53 19C50 18 48 18 46 19Z"
        fill={stemFill}
      />
      {/* Secondary sweeping leaf on bottom left */}
      <path
        d="M36 53C27 54 22 61 23 69C29 66 34 62 38 56C38 55 37 53 36 53Z"
        fill={accentFill}
      />
      {/* Upper small leaf */}
      <path
        d="M41 31C35 28 30 29 27 34C32 35 37 35 41 31Z"
        fill={accentFill}
      />

      {/* Signature burgundy/pomegranate 3-petal lotus blossom */}
      <path
        d="M47 46C53 39 62 37 68 41C63 46 56 49 47 46Z"
        fill={petalFill}
      />
      <path
        d="M47 45C51 36 56 30 62 29C61 36 56 42 47 45Z"
        fill={petalFill}
        opacity="0.88"
      />
      <path
        d="M48 48C55 47 62 50 66 56C59 56 52 54 48 48Z"
        fill={petalFill}
        opacity="0.82"
      />
      {/* Lower small burgundy bud */}
      <path
        d="M38 71C33 72 28 76 27 81C33 80 37 77 39 73C39 72 39 71 38 71Z"
        fill={petalFill}
      />
    </svg>
  );
}

export function PadmaLogo({
  variant = "light-bg",
  size = "md",
  showTagline = false,
  className = "",
}: PadmaLogoProps) {
  const isDark = variant === "dark-bg";

  if (variant === "medallion-only") {
    const medallionSize =
      size === "hero"
        ? "w-36 h-44 md:w-44 md:h-52"
        : size === "lg"
          ? "w-20 h-24"
          : "w-12 h-14";
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <PadmaEmblem variant="light-bg" className={medallionSize} />
      </div>
    );
  }

  const emblemSizes = {
    sm: "w-9 h-11",
    md: "w-11 h-14",
    lg: "w-14 h-17",
    hero: "w-24 h-28",
  };

  const titleSizes = {
    sm: "text-xl",
    md: "text-2xl md:text-[1.7rem]",
    lg: "text-3xl",
    hero: "text-4xl",
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <PadmaEmblem variant={variant} className={emblemSizes[size]} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight ${titleSizes[size]} ${
            isDark ? "text-[#F2E5C4]" : "text-[#2D4C2B]"
          }`}
        >
          پادما
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11px] font-medium ${
              isDark ? "text-[#D4DFC8]" : "text-[#63745D]"
            }`}
          >
            زیبایی و سلامتی، به روش طبیعی
          </span>
        )}
      </div>
    </div>
  );
}
