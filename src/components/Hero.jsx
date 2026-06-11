"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SamuraiLamp from "./lamps/SamuraiLamp";
import { useLights } from "./Lights";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef(null);
  const { night, toggle } = useLights();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap
        .timeline({ delay: 2.35 })
        .from(".hero-line", {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
        })
        .from(
          ".hero-lamp",
          { y: 60, scale: 0.94, opacity: 0, duration: 1.1, ease: "power3.out" },
          "<0.2"
        )
        .from(
          ".hero-meta",
          { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power2.out" },
          "<0.4"
        );

      // parallax drift while scrolling away
      gsap.to(".hero-lamp", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-type", {
        yPercent: -10,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-bg px-5 pb-0 pt-28 md:flex-row md:items-center md:px-12 md:pt-24"
    >
      {/* type block */}
      <div className="hero-type relative z-10 w-full">
        <p className="hero-meta mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-fg-dim md:text-sm">
          mroom.studio — handmade lamps
        </p>

        <h1 className="font-display leading-[0.92]">
          <span className="block overflow-hidden">
            <span className="hero-line block text-[17vw] text-outline md:text-[11vw]">
              turn on
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-[17vw] text-brand-bright md:text-[11vw]">
              the mood<span className="text-amber">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-meta mt-8 flex max-w-md flex-col gap-3">
          <p className="text-base leading-relaxed text-fg-dim md:text-lg">
            Pleated Samurai cones and glowing Mochi mushrooms, built to turn a
            room into a feeling.
          </p>
          <p dir="rtl" lang="fa" className="font-fa text-sm text-fg-dim">
            ساخته شده برای الهامِ حال‌وهوا
          </p>
          <div className="mt-2 flex items-center gap-4">
            <a
              href="#customize"
              className="rounded-full bg-brand px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-cream transition hover:bg-brand-bright"
            >
              Build your lamp
            </a>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-fg-dim">
              mood: {night ? "on" : "off"}
            </span>
          </div>
        </div>
      </div>

      {/* the lamp */}
      <button
        onClick={toggle}
        aria-pressed={night}
        aria-label={night ? "Turn the hero lamp off" : "Turn the hero lamp on"}
        className="hero-lamp relative z-20 mt-6 w-[64vw] self-center outline-none transition-transform duration-300 hover:scale-[1.015] sm:w-[46vw] md:absolute md:bottom-0 md:right-[4vw] md:mt-0 md:w-[36vw] md:self-auto lg:w-[30vw]"
      >
        <SamuraiLamp shade="#a32c26" base="#e9dfa6" on={night} className="w-full" />
        <span className="sr-only">toggle the light</span>
      </button>

      {/* floor line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-line" />
    </section>
  );
}
