"use client";

import { useId } from "react";

/* pleat endpoints along the shade's curved bottom edge */
const SHADE_A = { x: 45, y: 262 };
const SHADE_C = { x: 210, y: 300 };
const SHADE_B = { x: 375, y: 262 };
const PLEATS = 22;

function quadPoint(t) {
  const u = 1 - t;
  return {
    x: u * u * SHADE_A.x + 2 * u * t * SHADE_C.x + t * t * SHADE_B.x,
    y: u * u * SHADE_A.y + 2 * u * t * SHADE_C.y + t * t * SHADE_B.y,
  };
}

/**
 * The mroom Samurai table lamp — pleated cone shade on a pleated cone base.
 * shade / base take hex colors; sheer renders a translucent shade.
 * `on` lights the bulb: inner glow, halo, floor pool.
 */
export default function SamuraiLamp({
  shade = "#a32c26",
  base = "#f2eee4",
  sheer = false,
  on = false,
  className = "",
}) {
  const uid = useId().replace(/[:]/g, "");
  const halo = `halo-${uid}`;
  const pool = `pool-${uid}`;
  const inner = `inner-${uid}`;

  return (
    <svg
      viewBox="0 0 420 600"
      className={className}
      fill="none"
      role="img"
      aria-label={`Samurai lamp, light ${on ? "on" : "off"}`}
    >
      <defs>
        <radialGradient id={halo} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#ffc46b" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#ff9633" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ff9633" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={pool} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffc46b" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ff9633" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={inner} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3cf" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#ffc46b" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff9633" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* ─ light layers ─ */}
      <g
        style={{ opacity: on ? 1 : 0, transition: "opacity 0.7s ease" }}
        pointerEvents="none"
      >
        <ellipse cx="210" cy="240" rx="205" ry="220" fill={`url(#${halo})`} />
        <ellipse cx="210" cy="556" rx="160" ry="26" fill={`url(#${pool})`} />
      </g>

      {/* ─ base cone ─ */}
      <path
        className="lamp-part"
        d="M180 292 L150 510 Q210 532 270 510 L240 292 Q210 283 180 292 Z"
        fill={base}
      />
      {/* base pleats */}
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i + 1) / 13;
        const xTop = 182 + t * 56;
        const xBot = 153 + t * 114;
        const yBot = 511 + Math.sin(t * Math.PI) * 13;
        return (
          <line
            key={i}
            x1={xTop}
            y1={293}
            x2={xBot}
            y2={yBot}
            stroke="#1a0c08"
            strokeOpacity="0.16"
            strokeWidth="3"
          />
        );
      })}
      {/* base shading */}
      <path
        d="M240 292 L270 510 Q240 521 210 521 L210 288 Q226 288 240 292 Z"
        fill="#1a0c08"
        opacity="0.1"
      />

      {/* ─ bulb (visible through sheer shade) ─ */}
      <circle
        cx="210"
        cy="208"
        r="34"
        fill={on ? "#fff3cf" : "#d8cdb4"}
        opacity={sheer ? 0.9 : 0}
        style={{ transition: "opacity 0.5s ease, fill 0.5s ease" }}
      />

      {/* ─ shade cone ─ */}
      <path
        className="lamp-part"
        d="M188 78 L45 262 Q210 300 375 262 L232 78 Q210 68 188 78 Z"
        fill={shade}
        fillOpacity={sheer ? 0.55 : 1}
      />
      {/* inner light wash on the shade */}
      <path
        d="M188 78 L45 262 Q210 300 375 262 L232 78 Q210 68 188 78 Z"
        fill={`url(#${inner})`}
        style={{ opacity: on ? (sheer ? 0.9 : 0.55) : 0, transition: "opacity 0.7s ease" }}
        pointerEvents="none"
      />
      {/* pleat fan */}
      {Array.from({ length: PLEATS }, (_, i) => {
        const t = (i + 1) / (PLEATS + 1);
        const p = quadPoint(t);
        const apexX = 188 + t * 44;
        return (
          <line
            key={i}
            x1={apexX}
            y1={80}
            x2={p.x}
            y2={p.y}
            stroke="#1a0c08"
            strokeOpacity={i % 2 ? 0.2 : 0.1}
            strokeWidth="2.5"
          />
        );
      })}
      {/* shade rim */}
      <path
        d="M45 262 Q210 300 375 262"
        stroke="#1a0c08"
        strokeOpacity="0.25"
        strokeWidth="3"
      />

      {/* warm spill under the shade rim */}
      <ellipse
        cx="210"
        cy="280"
        rx="120"
        ry="20"
        fill="#ffc46b"
        style={{ opacity: on ? 0.5 : 0, transition: "opacity 0.7s ease" }}
        pointerEvents="none"
      />

      {/* ─ top knob ─ */}
      <ellipse className="lamp-part" cx="210" cy="72" rx="28" ry="12" fill={shade} />
      <ellipse cx="210" cy="69" rx="20" ry="7" fill="#fff" opacity="0.18" />
    </svg>
  );
}
