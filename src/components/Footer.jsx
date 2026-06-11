"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "./Logo";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const root = useRef(null);
  const path = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = path.current;
    const len = el.getTotalLength();
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(el, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="bg-brand-deep px-5 pb-10 pt-24 text-cream md:px-12">
      <div className="mx-auto max-w-6xl">
        <Logo ref={path} className="mx-auto w-full max-w-3xl text-cream" strokeWidth={12} />

        <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-cream/15 pt-8 text-sm md:flex-row">
          <p className="text-cream/70">
            © {new Date().getFullYear()} mroom.studio — made to inspire mood
          </p>
          <div className="flex items-center gap-7 font-semibold">
            <a
              href="https://instagram.com/mroom.studio"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-amber"
            >
              Instagram
            </a>
            <a
              href="https://t.me/mroomstudio"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-amber"
            >
              Telegram
            </a>
            <a href="#top" className="transition hover:text-amber">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
