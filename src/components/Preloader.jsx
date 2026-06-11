"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Logo } from "./Logo";

export default function Preloader() {
  const wrap = useRef(null);
  const path = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = path.current;
    const len = el.getTotalLength();

    if (reduced) {
      setGone(true);
      return;
    }

    gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.to(el, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" })
      .to(el, { scale: 0.96, transformOrigin: "50% 50%", duration: 0.2, ease: "power1.in" }, ">-0.1")
      .to(wrap.current, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
      });
    return () => tl.kill();
  }, []);

  if (gone) return null;

  return (
    <div
      ref={wrap}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand squiggle-bg"
      aria-hidden="true"
    >
      <Logo ref={path} className="w-64 text-cream md:w-96" strokeWidth={12} />
    </div>
  );
}
