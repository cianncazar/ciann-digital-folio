import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
import { SectionShell } from "@/components/public/SectionShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import ReactMarkdown from "react-markdown";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("title, short_description, cover_image_url")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  const project = data as { title: string; short_description: string | null; cover_image_url: string | null } | null;

  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.short_description ?? undefined,
    openGraph: {
      title: project.title,
      description: project.short_description ?? undefined,
      images: project.cover_image_url ? [project.cover_image_url] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: rawProject } = await supabase
    .from("projects")
    .select("*, categories(*), project_images(*)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!rawProject) notFound();

  const project = rawProject as any; // join query type not inferred by supabase-js
  const category = project.categories as { name: string } | null;
  const images = (project.project_images ?? []) as { id: string; image_url: string; alt_text: string | null; caption: string | null }[];

  return (
    <SectionShell>
      {/* Back */}
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm">
          <Link href="/portfolio">← Back to Portfolio</Link>
        </Button>
      </div>

      {/* Hero */}
      {project.cover_image_url && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-2xl border border-portfolio-accent/10">
          <Image
            src={project.cover_image_url}
            alt={`Cover image for ${project.title}`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      )}

      <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        {/* Main content */}
        <div className="flex-1">
          {category && <Badge variant="muted" className="mb-4">{category.name}</Badge>}
          <h1 className="font-heading text-3xl font-black uppercase text-portfolio-text sm:text-4xl">
            {project.title}
          </h1>
          {project.short_description && (
            <p className="mt-4 text-base text-portfolio-textMuted leading-relaxed">
              {project.short_description}
            </p>
          )}

          {/* Full content */}
          {project.content && (
            <div className="prose-portfolio mt-8">
              <ReactMarkdown>{project.content}</ReactMarkdown>
            </div>
          )}

          {/* Gallery */}
          {images.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 font-heading text-xl font-bold text-portfolio-text">Gallery</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {images.map((img) => (
                  <div key={img.id} className="overflow-hidden rounded-xl border border-portfolio-accent/10">
                    <Image
                      src={img.image_url}
                      alt={img.alt_text ?? project.title}
                      width={800}
                      height={500}
                      className="w-full object-cover"
                    />
                    {img.caption && (
                      <p className="p-2 text-xs text-portfolio-textMuted">{img.caption}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6 lg:w-64">
          {/* Project details */}
          <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5">
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
              Project Details
            </h2>
            <dl className="flex flex-col gap-3 text-sm">
              {project.role && (
                <div>
                  <dt className="font-semibold text-portfolio-text">Role</dt>
                  <dd className="text-portfolio-textMuted">{project.role}</dd>
                </div>
              )}
              {project.project_year && (
                <div>
                  <dt className="font-semibold text-portfolio-text">Year</dt>
                  <dd className="text-portfolio-textMuted">{project.project_year}</dd>
                </div>
              )}
              {project.client_name && (
                <div>
                  <dt className="font-semibold text-portfolio-text">Client</dt>
                  <dd className="text-portfolio-textMuted">{project.client_name}</dd>
                </div>
              )}
              {project.tools && project.tools.length > 0 && (
                <div>
                  <dt className="mb-2 font-semibold text-portfolio-text">Tools</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool: string) => (
                      <span
                        key={tool}
                        className="rounded-md bg-portfolio-background px-2 py-0.5 text-xs text-portfolio-oliveMuted"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            {project.live_url && (
              <Button asChild variant="primary" size="sm">
                <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                  View Live Site ↗
                </a>
              </Button>
            )}
            {project.github_url && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                  GitHub Repo ↗
                </a>
              </Button>
            )}
            {project.figma_url && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.figma_url} target="_blank" rel="noopener noreferrer">
                  Figma File ↗
                </a>
              </Button>
            )}
            {project.video_url && (
              <Button asChild variant="secondary" size="sm">
                <a href={project.video_url} target="_blank" rel="noopener noreferrer">
                  Watch Video ↗
                </a>
              </Button>
            )}
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}
