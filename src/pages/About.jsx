import { Github, Linkedin, Mail } from "../components/Icons";
import portrait from "../assets/basem.jpg";
import { profile } from "../data/site";

const layers = [
  { n: "01", title: "Frontend", items: "React · Next.js · Tailwind" },
  { n: "02", title: "Backend", items: "Node · Express · NestJS" },
  { n: "03", title: "Database", items: "MongoDB · MySQL · Postgres" },
];

const facts = [
  ["Location", profile.location],
  ["Role", "Full Stack / Backend"],
  ["Education", "Zagazig University, 2024"],
  ["Languages", "Arabic, English"],
];

export default function About() {
  return (
    <section className="shell pb-20 pt-16 md:pt-20">
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14">
        <div className="relative" data-reveal>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-accent/[0.06] blur-2xl"
          />
          <figure className="relative overflow-hidden rounded-[1.6rem] border border-line">
            <img
              src={portrait}
              alt={`${profile.name} portrait`}
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[10px] uppercase tracking-[0.24em] text-white/90">
              <span>{profile.name}</span>
              <span className="text-white/70">{profile.location}</span>
            </figcaption>
          </figure>
        </div>

        <div data-reveal style={{ "--d": "120ms" }}>
          <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.03em]">
            About<span className="text-accent">.</span>
          </h1>

          <div className="mt-6 max-w-lg space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Full stack developer in {profile.location}. I work mostly with React,
              Node.js, Express and MongoDB.
            </p>
            <p>
              2024 Computers &amp; Information graduate, Zagazig University. Backend
              training at Route Academy.
            </p>
          </div>

          <div className="mt-10 border-t border-line">
            <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {layers.map((layer) => (
                <div key={layer.title} className="py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <span className="text-[10px] tabular-nums tracking-[0.22em] text-muted">
                    {layer.n}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.01em]">
                    {layer.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{layer.items}</p>
                </div>
              ))}
            </div>
          </div>

          <dl className="mt-8 divide-y divide-line border-t border-line text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-cream">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-accent">
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
