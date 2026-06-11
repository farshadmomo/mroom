"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MochiLamp from "./lamps/MochiLamp";

gsap.registerPlugin(ScrollTrigger);

/* the warehouse shelf, but every mochi wakes up as you scroll */
const COLORS = [
  "#e4956a", "#e9dfa6", "#d77fa1", "#87925f",
  "#5c8dbe", "#c1271e", "#e8b84a", "#9a7bb5",
  "#f2eee4", "#e4956a", "#87925f", "#c1271e",
];

export default function MochiWall() {
  const root = useRef(null);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLitCount(COLORS.length);
      return;
    }
    const ctx = gsap.context(() => {
      const state = { n: 0 };
      gsap.to(state, {
        n: COLORS.length,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 65%",
          end: "bottom 60%",
          scrub: 0.5,
        },
        onUpdate: () => setLitCount(Math.round(state.n)),
      });

      gsap.from(".mochi-cell", {
        y: 40,
        opacity: 0,
        stagger: { each: 0.05, from: "random" },
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-bg-soft px-5 py-24 md:px-12 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-fg-dim">
              the mood shelf
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl leading-tight md:text-7xl">
              Scroll to wake them up<span className="text-amber">.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-fg-dim">
            Every mochi is hand-finished in the studio and tested with one
            question: does it make the room feel softer?
          </p>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 md:gap-x-8">
          {COLORS.map((c, i) => (
            <div key={i} className="mochi-cell relative">
              <MochiLamp color={c} on={i < litCount} className="w-full" />
              {/* shelf line */}
              <div className="absolute -bottom-3 left-[8%] right-[8%] h-[3px] rounded bg-line" />
            </div>
          ))}
        </div>

        <p className="mt-14 text-center text-xs font-semibold uppercase tracking-[0.3em] text-fg-dim">
          {litCount} / {COLORS.length} lamps awake
        </p>
      </div>
    </section>
  );
}
