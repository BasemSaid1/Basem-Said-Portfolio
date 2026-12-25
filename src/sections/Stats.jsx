import Count from "../components/Count";
import { projects } from "../data/projects";
import { skills } from "../data/site";

const techCount = skills.reduce((total, group) => total + group.items.length, 0);

const stats = [
  { value: projects.length, label: "Projects" },
  { value: techCount, label: "Technologies" },
  { value: skills.length, label: "Skill areas" },
];

export default function Stats() {
  return (
    <section className="shell">
      <dl className="grid grid-cols-3 gap-4 border-y border-line py-8">
        {stats.map((stat, i) => (
          <div key={stat.label} data-reveal style={{ "--d": `${i * 90}ms` }}>
            <dd className="font-display text-[clamp(1.8rem,5vw,2.6rem)] font-semibold leading-none tracking-[-0.02em]">
              <Count to={stat.value} />
            </dd>
            <dt className="mt-2 text-[11px] uppercase tracking-[0.18em] text-muted">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
