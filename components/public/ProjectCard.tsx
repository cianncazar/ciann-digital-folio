import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { ProjectWithCategory } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectWithCategory;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-accent/40 hover:shadow-lg hover:shadow-portfolio-accent/5">
      {/* Cover image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-portfolio-surfaceDark">
        {project.cover_image_url ? (
          <Image
            src={project.cover_image_url}
            alt={`Cover image for ${project.title}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          /* TODO: Add cover image via admin once uploaded */
          <div className="flex h-full items-center justify-center">
            <span className="text-xs text-portfolio-oliveMuted">No cover image</span>
          </div>
        )}
        {project.is_featured && (
          <div className="absolute left-3 top-3">
            <Badge variant="active">Featured</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Category */}
        {project.categories && (
          <Badge variant="muted">{project.categories.name}</Badge>
        )}

        {/* Title */}
        <h2 className="font-heading text-lg font-bold text-portfolio-text leading-snug">
          {project.title}
        </h2>

        {/* Description */}
        {project.short_description && (
          <p className="text-sm text-portfolio-textMuted line-clamp-2 flex-1">
            {project.short_description}
          </p>
        )}

        {/* Tools */}
        {project.tools && project.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tools.slice(0, 4).map((tool) => (
              <span
                key={tool}
                className="rounded-md bg-portfolio-background px-2 py-0.5 text-xs text-portfolio-oliveMuted"
              >
                {tool}
              </span>
            ))}
            {project.tools.length > 4 && (
              <span className="rounded-md bg-portfolio-background px-2 py-0.5 text-xs text-portfolio-oliveMuted">
                +{project.tools.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Link */}
        <Link
          href={`/portfolio/${project.slug}`}
          className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-portfolio-accent hover:text-portfolio-accentSoft transition-colors group/link"
          aria-label={`View project: ${project.title}`}
        >
          View Project
          <svg
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
