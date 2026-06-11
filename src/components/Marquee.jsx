"use client";

const ITEMS = [
  "samurai",
  "مود",
  "mochi",
  "made to inspire mood",
  "mini mochi",
  "هر رنگی که حالته",
];

export default function Marquee() {
  const row = (key) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === 1}>
      {ITEMS.map((t, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 font-display text-3xl text-cream md:text-5xl ${
              /[؀-ۿ]/.test(t) ? "font-fa" : ""
            }`}
          >
            {t}
          </span>
          <span className="h-3 w-3 rounded-full bg-amber" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-brand-deep bg-brand py-5 squiggle-bg">
      <div className="marquee-track flex w-max">{row(0)}{row(1)}</div>
    </div>
  );
}
