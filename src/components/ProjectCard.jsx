import { ArrowUpRight } from "./Icons";

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(project);
          }
        }}
        aria-label={`Open ${project.title}`}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-navy2"
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <div className="card-fade pointer-events-none absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <h3 className="text-base font-semibold">{project.title}</h3>
          <ArrowUpRight className="h-4 w-4 text-cream/70 transition-colors group-hover:text-accent" />
        </div>
      </div>
      <p className="mt-2 text-xs text-muted">
        {project.category}
        {project.year ? ` · ${project.year}` : ""}
      </p>
    </article>
  );
}
