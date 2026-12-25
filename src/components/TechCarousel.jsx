import { techStack } from "../data/tech";

const nearBlack = (hex) => {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return r + g + b < 150;
};

/* Infinite logo strip. Each mark carries its own brand colour; the name
   appears on hover. Brands that are near-black fall back to the text colour so
   they stay visible in the dark theme. */
export default function TechCarousel() {
  const row = [...techStack, ...techStack];

  return (
    <div className="marquee-mask marquee-pause overflow-hidden border-y border-line py-5">
      <ul className="marquee-track flex w-max items-center gap-10 md:gap-14">
        {row.map((tech, i) => (
          <li
            key={`${tech.name}-${i}`}
            className="tech-item flex shrink-0 items-center gap-3"
            style={{ "--brand": nearBlack(tech.hex) ? "currentColor" : tech.hex }}
            aria-hidden={i >= techStack.length}
          >
            <svg viewBox="0 0 24 24" className="tech-logo h-7 w-7 fill-current md:h-8 md:w-8" role="img" aria-label={tech.name}>
              <path d={tech.path} />
            </svg>
            <span className="tech-name text-[10px] uppercase tracking-[0.22em] text-muted transition-colors">
              {tech.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
