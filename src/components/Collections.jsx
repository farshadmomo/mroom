"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SamuraiLamp from "./lamps/SamuraiLamp";
import MochiLamp from "./lamps/MochiLamp";
import { useLights } from "./Lights";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    id: "samurai",
    name: "Samurai",
    fa: "سامورایی",
    blurb:
      "The pleated icon. A paper-crisp cone shade over a ribbed cone base — pick a different color for every part.",
    price: "from 2,480,000 T",
    accent: "#a32c26",
    Lamp: (night) => (
      <SamuraiLamp shade="#a32c26" base="#f2eee4" on={night} className="h-full w-auto" />
    ),
  },
  {
    id: "mochi",
    name: "Mochi",
    fa: "موچی",
    blurb:
      "A soft mushroom of light. Squeezably round, warm as fresh bread, happiest sitting on the floor.",
    price: "from 1,890,000 T",
    accent: "#87925f",
    Lamp: (night) => <MochiLamp color="#e4956a" on={night} className="h-full w-auto" />,
  },
  {
    id: "mini-mochi",
    name: "Mini Mochi",
    fa: "مینی موچی",
    blurb:
      "The pocket mood. Same glow, smaller footprint — for desks, shelves and bedside whispering.",
    price: "from 980,000 T",
    accent: "#5c8dbe",
    Lamp: (night) => (
      <div className="flex h-full items-end gap-6">
        <MochiLamp color="#5c8dbe" on={night} className="h-2/3 w-auto" />
        <MochiLamp color="#e9dfa6" on={night} className="h-1/2 w-auto" />
      </div>
    ),
  },
];

export default function Collections() {
  const root = useRef(null);
  const track = useRef(null);
  const { night } = useLights();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = gsap.matchMedia();
    if (!reduced) {
      mm.add("(min-width: 768px)", () => {
        gsap.to(track.current, {
          x: () => -(track.current.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${track.current.scrollWidth - window.innerWidth}`,
          },
        });
      });
    }
    return () => mm.revert();
  }, []);

  return (
    <section id="collections" ref={root} className="overflow-hidden bg-bg">
      <div className="px-5 pt-20 md:px-12 md:pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-fg-dim">
          the family
        </p>
        <h2 className="mt-3 font-display text-5xl md:text-7xl">
          Three ways to glow<span className="text-brand-bright">.</span>
        </h2>
      </div>

      <div
        ref={track}
        className="flex flex-col gap-10 px-5 py-14 md:w-max md:flex-row md:gap-0 md:px-0 md:py-20"
      >
        {PANELS.map((p, i) => (
          <article
            key={p.id}
            className="col-panel relative flex w-full shrink-0 flex-col items-center gap-8 md:w-screen md:flex-row md:justify-center md:gap-20 md:px-24"
          >
            {/* accent disc */}
            <div className="relative flex h-[46vh] items-end justify-center md:h-[58vh]">
              <div
                className="absolute left-1/2 top-1/2 -z-10 h-[110%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-2xl"
                style={{ background: p.accent }}
              />
              {p.Lamp(night)}
            </div>

            <div className="max-w-md text-center md:text-left">
              <span className="font-display text-8xl leading-none text-outline opacity-30 md:text-9xl">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-5xl md:text-6xl" style={{ color: p.accent }}>
                {p.name}
              </h3>
              <p dir="rtl" lang="fa" className="mt-1 font-fa text-lg text-fg-dim">
                {p.fa}
              </p>
              <p className="mt-4 leading-relaxed text-fg-dim">{p.blurb}</p>
              <div className="mt-6 flex items-center justify-center gap-5 md:justify-start">
                <span className="text-sm font-bold uppercase tracking-wider">{p.price}</span>
                <a
                  href="#customize"
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:bg-brand hover:text-cream"
                >
                  Customize →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
