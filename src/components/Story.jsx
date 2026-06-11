"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MochiLamp from "./lamps/MochiLamp";
import { useLights } from "./Lights";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  "We started with one pleated cone",
  "and a question:",
  "why do rooms feel like nothing?",
];

export default function Story() {
  const root = useRef(null);
  const { night } = useLights();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".story-line", root.current).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.12, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 50%",
              scrub: true,
            },
          }
        );
      });
      gsap.to(".story-mochi", {
        yPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={root}
      className="relative overflow-hidden bg-panel-red px-5 py-28 text-cream squiggle-bg md:px-12 md:py-40"
    >
      <div className="story-mochi absolute -right-10 top-12 w-44 opacity-80 md:right-16 md:w-64">
        <MochiLamp color="#e9dfa6" on={night} className="w-full" />
      </div>

      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cream/60">
          the studio
        </p>
        <div className="mt-8 font-display text-4xl leading-snug md:text-6xl md:leading-snug">
          {LINES.map((l, i) => (
            <p key={i} className="story-line">
              {l}
            </p>
          ))}
        </div>

        <div className="mt-14 grid gap-10 text-cream/85 md:grid-cols-2">
          <p className="leading-relaxed">
            mroom is a small lamp studio with a big obsession: mood. Every
            Samurai shade is pleated by hand, every Mochi is sanded until it
            begs to be squeezed, and every color in the palette earned its
            place on the shelf.
          </p>
          <p className="leading-relaxed">
            29 drops later, 6,700+ rooms glow a little differently. Find us at{" "}
            <a
              href="https://instagram.com/mroom.studio"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-amber decoration-2 underline-offset-4 transition hover:text-amber"
            >
              @mroom.studio
            </a>{" "}
            — made to inspire mood.
          </p>
        </div>
      </div>
    </section>
  );
}
