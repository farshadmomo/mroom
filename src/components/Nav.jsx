"use client";

import { Logo } from "./Logo";
import { useLights } from "./Lights";

export default function Nav() {
  const { night } = useLights();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 md:px-10">
      <a
        href="#top"
        aria-label="mroom home"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand shadow-lg shadow-black/20 md:h-14 md:w-14"
      >
        <Logo className="w-8 text-cream md:w-9" strokeWidth={18} />
      </a>

      <div className="hidden items-center gap-8 text-sm font-medium tracking-wide md:flex">
        <a href="#collections" className="opacity-80 transition hover:opacity-100">
          Collections
        </a>
        <a href="#customize" className="opacity-80 transition hover:opacity-100">
          Build yours
        </a>
        <a href="#story" className="opacity-80 transition hover:opacity-100">
          Story
        </a>
      </div>

      <a
        href="#customize"
        className="mr-12 rounded-full border border-line bg-bg/60 px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition hover:bg-brand hover:text-cream md:mr-16"
      >
        Bag · 0
      </a>
      <span className="sr-only">{night ? "Night mode" : "Day mode"}</span>
    </nav>
  );
}
