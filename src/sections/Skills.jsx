import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { Arrow } from "../components/Icons";
import { skills } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

export default function Skills() {
  const rail = useRef(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
    setEdges({ start: el.scrollLeft <= 2, end: max - el.scrollLeft <= 2 });
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const step = (dir) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const width = card
      ? card.getBoundingClientRect().width + 20
      : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  const active = Math.round(progress * (skills.length - 1));

  return (
    <section
      id="skills"
      className="shell scroll-mt-28 border-t border-line py-16 md:py-20"
    >
      <div className="flex items-end justify-between gap-6" data-reveal>
        <SectionHeading title="Skills" />
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label="Previous skill group"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-accent hover:bg-accent hover:text-navy disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-cream"
          >
            <Arrow className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label="Next skill group"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-accent hover:bg-accent hover:text-navy disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-cream"
          >
            <Arrow className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        onScroll={sync}
        className="skill-rail -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0"
      >
        {skills.map((group, i) => (
          <article
            key={group.group}
            data-card
            data-reveal
            style={{ "--d": `${i * 70}ms` }}
            className={`flex snap-start shrink-0 basis-[86%] flex-col rounded-2xl border p-6 transition-colors duration-300 sm:basis-[54%] md:p-7 lg:basis-[30.5%] ${
              i === active
                ? "border-cream/35 bg-navy3"
                : "border-line hover:border-cream/25"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] tabular-nums tracking-[0.2em] text-muted">
                {pad(i + 1)}
              </span>
              <span className="h-px w-8 bg-line" />
            </div>

            <h3 className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium tracking-[-0.025em]">
              {group.group}
            </h3>

            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] leading-snug">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="skill-item text-muted transition-colors hover:text-cream"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
