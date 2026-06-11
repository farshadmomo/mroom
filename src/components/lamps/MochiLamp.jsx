"use client";

import { useId } from "react";

/**
 * The mroom Mochi lamp — a squishy glowing mushroom.
 */
export default function MochiLamp({
  color = "#ff9633",
  on = false,
  className = "",
}) {
  const uid = useId().replace(/[:]/g, "");
  const glow = `mglow-${uid}`;
  const sheen = `msheen-${uid}`;

  return (
    <svg
      viewBox="0 0 240 260"
      className={className}
      fill="none"
      role="img"
      aria-label={`Mochi lamp, light ${on ? "on" : "off"}`}
    >
      <defs>
        <radialGradient id={glow} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffc46b" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ff9633" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={sheen} cx="38%" cy="22%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo */}
      <ellipse
        cx="120"
        cy="110"
        rx="115"
        ry="105"
        fill={`url(#${glow})`}
        style={{ opacity: on ? 1 : 0, transition: "opacity 0.6s ease" }}
      />

      {/* body */}
      <path
        className="lamp-part"
        d="M86 150 h68 a8 8 0 0 1 8 8 v40 a26 26 0 0 1 -26 26 h-32 a26 26 0 0 1 -26 -26 v-40 a8 8 0 0 1 8 -8 Z"
        fill={color}
      />
      <path
        d="M120 150 h34 a8 8 0 0 1 8 8 v40 a26 26 0 0 1 -26 26 h-16 Z"
        fill="#1a0c08"
        opacity="0.12"
      />

      {/* dome */}
      <path
        className="lamp-part"
        d="M24 122 C24 52 62 26 120 26 C178 26 216 52 216 122 C216 146 192 154 120 154 C48 154 24 146 24 122 Z"
        fill={color}
      />
      {/* lit dome wash */}
      <path
        d="M24 122 C24 52 62 26 120 26 C178 26 216 52 216 122 C216 146 192 154 120 154 C48 154 24 146 24 122 Z"
        fill="#ffc46b"
        style={{ opacity: on ? 0.45 : 0, transition: "opacity 0.6s ease" }}
        pointerEvents="none"
      />
      <path
        d="M24 122 C24 52 62 26 120 26 C178 26 216 52 216 122 C216 146 192 154 120 154 C48 154 24 146 24 122 Z"
        fill={`url(#${sheen})`}
        pointerEvents="none"
      />

      {/* underside glow line */}
      <ellipse
        cx="120"
        cy="152"
        rx="78"
        ry="10"
        fill="#fff3cf"
        style={{ opacity: on ? 0.85 : 0, transition: "opacity 0.6s ease" }}
      />

      {/* floor pool */}
      <ellipse
        cx="120"
        cy="236"
        rx="86"
        ry="14"
        fill={`url(#${glow})`}
        style={{ opacity: on ? 1 : 0, transition: "opacity 0.6s ease" }}
      />
    </svg>
  );
}
