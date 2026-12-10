import React from "react";

/**
 * 8-petal Persian botanical rosette placed beside section headings
 */
export function SectionRosette({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <g transform="translate(16, 16)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <path
            key={angle}
            d="M0 -3 C2.2 -6.5 2.4 -11.5 0 -13.5 C-2.4 -11.5 -2.2 -6.5 0 -3Z"
            fill={i % 2 === 0 ? "#8E1F40" : "#5D7D54"}
            transform={`rotate(${angle})`}
            opacity={i % 2 === 0 ? "0.95" : "0.75"}
          />
        ))}
        <circle r="3.2" fill="#FBF7EE" stroke="#C7A055" strokeWidth="1.2" />
        <circle r="1.3" fill="#8E1F40" />
      </g>
    </svg>
  );
}

/**
 * Subtle Persian lotus divider used beneath banners & headings
 */
export function LotusDivider({ className = "w-44 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="14" x2="84" y2="14" stroke="#C7A055" strokeWidth="1" opacity="0.7" />
      <line x1="136" y1="14" x2="208" y2="14" stroke="#C7A055" strokeWidth="1" opacity="0.7" />
      <circle cx="88" cy="14" r="2" fill="#8E1F40" opacity="0.7" />
      <circle cx="132" cy="14" r="2" fill="#8E1F40" opacity="0.7" />
      {/* Center lotus */}
      <path d="M110 4 C113 9 113 17 110 21 C107 17 107 9 110 4Z" fill="#8E1F40" />
      <path d="M110 21 C103 18 99 13 98 8 C104 10 108 15 110 21Z" fill="#8E1F40" opacity="0.72" />
      <path d="M110 21 C117 18 121 13 122 8 C116 10 112 15 110 21Z" fill="#8E1F40" opacity="0.72" />
      <path d="M110 22 C104 22 98 20 94 17 C99 17 105 19 110 22Z" fill="#4E6E47" />
      <path d="M110 22 C116 22 122 20 126 17 C121 17 115 19 110 22Z" fill="#4E6E47" />
    </svg>
  );
}

/**
 * Corner Persian botanical arabesque flourish (for footer, promo banners, hero)
 */
export function FloralCornerOrnament({
  className = "w-40 h-40",
  variant = "gold-dark",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  variant?: "gold-dark" | "soft-parchment";
  flipX?: boolean;
  flipY?: boolean;
}) {
  const strokeMain = variant === "gold-dark" ? "#D6B265" : "#C4A35E";
  const leafColor = variant === "gold-dark" ? "#7EA06B" : "#6D8C61";
  const blossomColor = variant === "gold-dark" ? "#D97C8D" : "#B8536B";
  const blossomDeep = variant === "gold-dark" ? "#9F2D4B" : "#8E1F40";

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
      }}
      aria-hidden="true"
    >
      {/* Flowing golden vines */}
      <path
        d="M6 174 C12 124 38 78 96 42 C125 24 152 16 174 10"
        stroke={strokeMain}
        strokeWidth="1.6"
        opacity="0.75"
      />
      <path
        d="M18 174 C36 140 66 112 114 96 C134 89 156 88 172 90"
        stroke={strokeMain}
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M6 130 C32 108 58 76 72 34 C76 22 80 12 84 6"
        stroke={strokeMain}
        strokeWidth="1.2"
        opacity="0.55"
      />

      {/* Botanical leaves */}
      <path d="M50 112 C42 96 48 80 62 76 C64 92 60 106 50 112Z" fill={leafColor} opacity="0.65" />
      <path d="M76 82 C70 66 78 52 94 50 C94 65 88 76 76 82Z" fill={leafColor} opacity="0.7" />
      <path d="M108 56 C108 42 120 32 134 34 C130 48 120 55 108 56Z" fill={leafColor} opacity="0.6" />
      <path d="M40 144 C26 138 18 124 22 110 C34 118 40 130 40 144Z" fill={leafColor} opacity="0.6" />
      <path d="M98 110 C106 98 122 94 134 102 C122 112 110 115 98 110Z" fill={leafColor} opacity="0.55" />

      {/* Main corner Persian rose / blossom */}
      <g transform="translate(34, 144)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-12"
            rx="7"
            ry="11"
            fill={blossomColor}
            opacity="0.82"
            transform={`rotate(${a})`}
          />
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-8"
            rx="4.5"
            ry="7"
            fill={blossomDeep}
            opacity="0.78"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="5" fill="#E8C77B" />
      </g>

      {/* Secondary smaller blossom */}
      <g transform="translate(88, 66)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-8"
            rx="4.5"
            ry="7.5"
            fill={blossomColor}
            opacity="0.78"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="3.5" fill="#E8C77B" />
      </g>

      {/* Third tiny bud */}
      <g transform="translate(136, 28)">
        {[0, 90, 180, 270].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-5"
            rx="3"
            ry="5"
            fill={blossomDeep}
            opacity="0.7"
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="2.2" fill="#E8C77B" />
      </g>
    </svg>
  );
}

/**
 * Decorative scalloped Persian frame wrapper for category medallions
 */
export function ScallopedCategoryFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-[26px] p-1.5 padma-scallop-frame transition-transform duration-300 group-hover:-translate-y-1 ${className}`}
    >
      {/* Subtle corner dots */}
      <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C7A055]/60" />
      <span className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C7A055]/60" />
      <div className="relative w-full h-full overflow-hidden rounded-[20px] bg-[#F3EBD8]">
        {children}
      </div>
    </div>
  );
}
