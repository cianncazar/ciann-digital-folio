import { ProjectCard } from "./ProjectCard";
import type { ProjectWithCategory } from "@/types/portfolio";

interface ProjectGridProps {
  projects: ProjectWithCategory[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-10 text-center">
        <p className="font-heading text-lg font-bold text-portfolio-text">No projects yet</p>
        <p className="mt-2 text-sm text-portfolio-textMuted">
          Projects will appear here once published.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
