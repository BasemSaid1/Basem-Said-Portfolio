import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectRail from "../components/ProjectRail";
import ProjectModal from "../components/ProjectModal";
import { categories, projects } from "../data/projects";

export default function Work() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);

  const counts = useMemo(() => {
    const map = { all: projects.length };
    projects.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = category === "all" || p.category === category;
      const inQuery = !q || p.title.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [category, query]);

  return (
    <>
      <section className="shell pb-8 pt-4 md:pt-6" data-reveal>
        <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold tracking-[-0.03em]">
          Work<span className="text-accent">.</span>
        </h1>
      </section>

      <section className="shell pb-20">
        <div className="flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={category === c.id}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  category === c.id
                    ? "border-accent bg-accent text-navy"
                    : "border-line text-muted hover:text-cream"
                }`}
              >
                {c.label} <span className="opacity-60">{counts[c.id] || 0}</span>
              </button>
            ))}
          </div>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search projects"
            className="w-full rounded-full border border-line bg-navy2 px-4 py-1.5 text-sm text-cream outline-none placeholder:text-muted focus:border-accent md:w-56"
          />
        </div>

        {filtered.length > 0 && (
          <div className="mt-8 lg:hidden">
            <ProjectRail
              key={`${category}-${query}`}
              projects={filtered}
              onOpen={setActive}
            />
          </div>
        )}

        <div className="mt-8 hidden grid-cols-1 gap-5 lg:grid lg:grid-cols-3">
          {filtered.map((project, i) => (
            <div key={project.id} data-reveal style={{ "--d": `${(i % 3) * 80}ms` }}>
              <ProjectCard project={project} onOpen={setActive} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">No projects found.</p>
        )}
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
