"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SamuraiLamp from "./lamps/SamuraiLamp";

gsap.registerPlugin(ScrollTrigger);

const SHADES = [
  { id: "red", label: "Red", fa: "قرمز", hex: "#a32c26" },
  { id: "matcha", label: "Matcha", fa: "سبزخردلی", hex: "#8a9468" },
  { id: "blue", label: "Blue", fa: "آبی", hex: "#4f7fb5" },
  { id: "butter", label: "Butter", fa: "کره‌ای", hex: "#e9dfa6" },
  { id: "white", label: "White", fa: "سفید", hex: "#f2eee4" },
  { id: "sheer", label: "Sheer", fa: "شفاف", hex: "#efe9d8", sheer: true },
];

const BASES = [
  { id: "red", label: "Red", fa: "قرمز", hex: "#a32c26" },
  { id: "white", label: "White", fa: "سفید", hex: "#f2eee4" },
  { id: "blue", label: "Blue", fa: "آبی", hex: "#4f7fb5" },
  { id: "jade", label: "Jade", fa: "سبزیشمی", hex: "#4f5b43" },
  { id: "brown", label: "Brown", fa: "قهوه‌ای", hex: "#8b5a3c" },
  { id: "midnight", label: "Midnight", fa: "سرمه‌ای", hex: "#2b3a52" },
];

function SwatchRow({ title, fa, options, value, onPick }) {
  return (
    <fieldset>
      <legend className="flex items-baseline gap-3">
        <span className="text-sm font-bold uppercase tracking-[0.25em]">{title}</span>
        <span dir="rtl" lang="fa" className="font-fa text-sm text-fg-dim">
          {fa}
        </span>
      </legend>
      <div className="mt-4 flex flex-wrap gap-4">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onPick(o)}
            aria-pressed={value.id === o.id}
            aria-label={`${title}: ${o.label}`}
            title={`${o.label} · ${o.fa}`}
            className="swatch h-11 w-11 rounded-full border border-line"
            style={{
              background: o.sheer
                ? `repeating-linear-gradient(45deg, ${o.hex}, ${o.hex} 4px, transparent 4px, transparent 7px)`
                : o.hex,
              color: o.hex,
            }}
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-fg-dim">
        {value.label} <span dir="rtl" lang="fa" className="font-fa">· {value.fa}</span>
      </p>
    </fieldset>
  );
}

export default function Customizer() {
  const root = useRef(null);
  const lampWrap = useRef(null);
  const [shade, setShade] = useState(SHADES[0]);
  const [base, setBase] = useState(BASES[3]);
  const [on, setOn] = useState(true);
  const [toast, setToast] = useState(false);

  const pop = () => {
    gsap.fromTo(
      lampWrap.current,
      { scale: 0.985 },
      { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" }
    );
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(".cz-in", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const addToBag = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3200);
  };

  return (
    <section id="customize" ref={root} className="relative bg-bg px-5 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        {/* preview */}
        <div className="cz-in relative order-2 flex justify-center md:order-1">
          <div
            className="absolute left-1/2 top-1/2 -z-10 h-[85%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl transition-colors duration-700"
            style={{ background: shade.sheer ? "#ffc46b" : shade.hex }}
          />
          <div ref={lampWrap} className="w-72 md:w-96">
            <SamuraiLamp
              shade={shade.hex}
              base={base.hex}
              sheer={!!shade.sheer}
              on={on}
              className="w-full"
            />
          </div>

          {/* the switch */}
          <button
            type="button"
            onClick={() => setOn((v) => !v)}
            aria-pressed={on}
            className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-bg-soft px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition hover:border-amber"
          >
            <span
              className="block h-3 w-3 rounded-full transition-colors duration-300"
              style={{ background: on ? "var(--amber)" : "var(--line)" }}
            />
            {on ? "light on" : "light off"}
          </button>
        </div>

        {/* controls */}
        <div className="order-1 md:order-2">
          <p className="cz-in text-xs font-semibold uppercase tracking-[0.35em] text-fg-dim">
            the workshop
          </p>
          <h2 className="cz-in mt-3 font-display text-5xl leading-tight md:text-6xl">
            Build your Samurai<span className="text-brand-bright">.</span>
          </h2>
          <p className="cz-in mt-4 max-w-md leading-relaxed text-fg-dim">
            Shade and base, mixed your way. Go tonal, go clashing, go sheer —
            there is no wrong mood.
          </p>

          <div className="mt-10 flex flex-col gap-10">
            <div className="cz-in">
              <SwatchRow
                title="Lamp shade"
                fa="شید"
                options={SHADES}
                value={shade}
                onPick={(o) => {
                  setShade(o);
                  pop();
                }}
              />
            </div>
            <div className="cz-in">
              <SwatchRow
                title="Base"
                fa="پایه"
                options={BASES}
                value={base}
                onPick={(o) => {
                  setBase(o);
                  pop();
                }}
              />
            </div>
          </div>

          <div className="cz-in mt-12 flex flex-wrap items-center gap-6 border-t border-line pt-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-fg-dim">total</p>
              <p className="font-display text-3xl">2,480,000 T</p>
            </div>
            <button
              type="button"
              onClick={addToBag}
              className="rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-wider text-cream transition hover:scale-[1.03] hover:bg-brand-bright active:scale-95"
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>

      {/* toast */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-8 left-1/2 z-[70] -translate-x-1/2 transition-all duration-500"
        style={{
          opacity: toast ? 1 : 0,
          transform: `translate(-50%, ${toast ? 0 : 16}px)`,
        }}
      >
        <div className="flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-cream shadow-xl shadow-black/30">
          <span className="h-2.5 w-2.5 rounded-full bg-amber" />
          Added — your mood is in the bag.
        </div>
      </div>
    </section>
  );
}
