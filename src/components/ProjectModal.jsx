import { useEffect } from "react";
import { ArrowUpRight, Close, Github } from "./Icons";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button type="button" aria-label="Close project" onClick={onClose} className="absolute inset-0 bg-navy/85" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-navy2"
      >
        <img src={project.image} alt={`${project.title} preview`} className="max-h-[50vh] w-full object-cover object-top" />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-navy/80 text-cream"
          aria-label="Close"
        >
          <Close />
        </button>

        <div className="p-6">
          <p className="text-xs text-muted">
            {project.category}
            {project.year ? ` · ${project.year}` : ""}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{project.title}</h3>
          <p className="mt-2 text-sm text-muted">{project.line}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.demo ? (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-accent">
                Live site
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
            {project.code ? (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Github className="h-4 w-4" />
                Code
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
