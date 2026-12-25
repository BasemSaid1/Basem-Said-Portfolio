import SectionHeading from "../components/SectionHeading";
import { timeline } from "../data/site";

export default function Timeline() {
  return (
    <section className="shell border-t border-line py-16 md:py-20">
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] md:gap-14">
        <div data-reveal className="md:sticky md:top-28 md:self-start">
          <SectionHeading title="Experience" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Where the work and the training come from.
          </p>
        </div>

        <ol className="relative border-l border-line pl-6 md:pl-8">
          {timeline.map((item, i) => (
            <li
              key={`${item.title}-${item.year}`}
              data-reveal
              style={{ "--d": `${i * 80}ms` }}
              className="group relative pb-10 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-[0.6rem] h-[7px] w-[7px] rounded-full bg-line transition-colors duration-300 group-hover:bg-accent md:-left-[37px]"
              />
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.28em] text-muted">
                  {item.year}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted/70">
                  {item.kind}
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{item.place}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
