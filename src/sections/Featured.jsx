import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ProjectRail from "../components/ProjectRail";
import { Arrow } from "../components/Icons";
import { featured, projects } from "../data/projects";

export default function Featured({ onOpen }) {
  return (
    <section className="shell border-t border-line py-16 md:py-20">
      <div data-reveal>
        <SectionHeading
          title="Selected work"
          aside={
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-cream"
            >
              All {projects.length} projects
              <Arrow className="h-4 w-4" />
            </Link>
          }
        />
      </div>

      <div className="mt-8" data-reveal>
        <ProjectRail projects={featured} onOpen={onOpen} />
      </div>
    </section>
  );
}
