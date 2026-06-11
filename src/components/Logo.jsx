"use client";

import { forwardRef } from "react";

/**
 * Hand-drawn loopy "mroom" script wordmark.
 * One continuous stroke so it can draw itself (stroke-dash animation).
 */
export const LOGO_VIEWBOX = "0 0 310 120";

export const Logo = forwardRef(function Logo(
  { className = "", strokeWidth = 13, ...rest },
  ref
) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="none"
      aria-label="mroom"
      role="img"
      className={className}
      {...rest}
    >
      <path
        ref={ref}
        d="M14 84
           C14 52 24 43 31 50 C38 57 40 70 40 84
           C40 52 50 43 57 50 C64 57 66 70 66 84
           C66 52 76 43 83 50 C90 57 92 70 92 84
           C92 50 100 38 110 42 C116 44 118 51 113 54
           C118 56 124 68 126 84
           C128 60 136 44 152 44 C166 44 172 56 166 66
           C160 76 146 76 142 66 C138 56 146 50 154 54
           C162 58 162 70 166 84
           C178 60 186 44 202 44 C216 44 222 56 216 66
           C210 76 196 76 192 66 C188 56 196 50 204 54
           C212 58 212 70 216 84
           C216 52 226 43 233 50 C240 57 242 70 242 84
           C242 52 252 43 259 50 C266 57 268 70 268 84
           C268 52 278 43 285 50 C292 57 294 70 294 84"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/** Red roundel with white wordmark, like the IG avatar. */
export function LogoBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-brand ${className}`}
    >
      <Logo className="w-[68%] text-cream" strokeWidth={16} />
    </span>
  );
}
