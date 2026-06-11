"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useLights } from "./Lights";

/**
 * The iconic mroom switch: a cord hanging from the top of the viewport.
 * Pull it — the whole site changes mood.
 */
export default function PullCord() {
  const { night, toggle } = useLights();
  const cord = useRef(null);

  const pull = () => {
    const el = cord.current;
    gsap
      .timeline()
      .to(el, { y: 26, duration: 0.16, ease: "power2.out" })
      .add(toggle, ">-0.02")
      .to(el, { y: 0, duration: 1.1, ease: "elastic.out(1, 0.35)" });
  };

  return (
    <div className="pointer-events-none fixed right-6 top-0 z-[60] md:right-14">
      <button
        ref={cord}
        onClick={pull}
        aria-pressed={night}
        aria-label={night ? "Turn the lights on (day mode)" : "Turn the lights off (night mode)"}
        title={night ? "pull for daylight" : "pull for mood"}
        className="group pointer-events-auto flex flex-col items-center outline-none"
      >
        <span className="block h-24 w-[3px] rounded-b bg-fg/50 transition group-hover:bg-fg/80 md:h-32" />
        <span className="relative -mt-px block h-7 w-7 rounded-full border-2 border-fg/60 bg-brand shadow-md transition group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-amber">
          <span
            className="absolute inset-1 rounded-full bg-amber transition-opacity duration-500"
            style={{ opacity: night ? 1 : 0 }}
          />
        </span>
        <span className="mt-2 rotate-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-dim opacity-0 transition group-hover:opacity-100">
          pull
        </span>
      </button>
    </div>
  );
}
