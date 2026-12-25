import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { Arrow } from "./Icons";

/* Project slider with visible controls: prev / next arrows plus either dot
   indicators (short lists) or a progress line with a counter (long lists).
   Native momentum scrolling, so touch and trackpad work as expected. */
export default function ProjectRail({ projects, onOpen }) {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);
  const total = projects.length;
  const useDots = total <= 8;

  const read = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const first = el.firstElementChild;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const step = first.getBoundingClientRect().width + gap;
    if (!step) return;
    setIndex(Math.max(0, Math.min(total - 1, Math.round(el.scrollLeft / step))));
  }, [total]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    setIndex(0);
    el.scrollLeft = 0;
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      el.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [read]);

  const goTo = useCallback(
    (next) => {
      const el = scroller.current;
      if (!el) return;
      const target = el.children[Math.max(0, Math.min(total - 1, next))];
      if (!target) return;
      const left =
        target.getBoundingClientRect().left -
        el.getBoundingClientRect().left +
        el.scrollLeft;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    },
    [total]
  );

  const atStart = index <= 0;
  const atEnd = index >= total - 1;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between gap-4">
        {useDots ? (
          <div className="flex flex-wrap items-center gap-2">
            {projects.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${project.title}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-accent" : "w-2 bg-cream/25 hover:bg-cream/50"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center gap-3">
            <div className="relative h-[2px] max-w-[220px] flex-1 overflow-hidden rounded-full bg-line">
              <span
                className="rail-bar absolute inset-y-0 left-0 rounded-full bg-accent"
                style={{
                  width: `calc(100% / ${total})`,
                  transform: `translateX(${index * 100}%)`,
                }}
              />
            </div>
            <span className="tabular-nums text-[11px] text-muted">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={atStart}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-navy3 text-cream transition-colors hover:border-accent hover:bg-accent hover:text-navy disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-navy3 disabled:hover:text-cream"
          >
            <Arrow className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={atEnd}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-navy3 text-cream transition-colors hover:border-accent hover:bg-accent hover:text-navy disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-navy3 disabled:hover:text-cream"
          >
            <Arrow className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ul
        ref={scroller}
        tabIndex={0}
        className="rail no-scrollbar -mx-[4vw] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[4vw] pb-1 focus:outline-none sm:mx-0 sm:px-0"
        aria-label="Projects"
      >
        {projects.map((project) => (
          <li
            key={project.id}
            className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
          >
            <ProjectCard project={project} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </div>
  );
}
