import { createPublicClient } from "@/lib/supabase/public";
import { HeroProfileCard } from "@/components/public/HeroProfileCard";
import { SkillIconRow } from "@/components/public/SkillIconRow";
import { ProjectCard } from "@/components/public/ProjectCard";
import { SectionShell } from "@/components/public/SectionShell";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import type { ProjectWithCategory } from "@/types/portfolio";

export default async function HomePage() {
  const supabase = createPublicClient();

  const [{ data: profile }, { data: categories }, { data: skills }, { data: featuredProjects }] =
    await Promise.all([
      supabase.from("profiles").select("*").order("updated_at", { ascending: false }).limit(1).maybeSingle(),
      supabase.from("categories").select("*").eq("is_active", true).order("sort_order"),
      supabase.from("skills").select("*").eq("is_visible", true).order("sort_order"),
      supabase
        .from("projects")
        .select("*, categories(*), project_images(*)")
        .eq("is_published", true)
        .eq("is_featured", true)
        .order("sort_order")
        .limit(3),
    ]);

  if (!profile) {
    return (
      <SectionShell>
        <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-12 text-center">
          <h1 className="font-heading text-2xl font-black text-portfolio-accent">
            Portfolio Coming Soon
          </h1>
          <p className="mt-3 text-sm text-portfolio-textMuted">
            {/* TODO: Remove once profile is configured in admin */}
            Set up your profile in the admin panel to get started.
          </p>
        </div>
      </SectionShell>
    );
  }

  return (
    <>
      {/* Hero */}
      <SectionShell>
        <HeroProfileCard profile={profile} categories={categories ?? []} />

        {/* Skills row below hero */}
        {skills && skills.length > 0 && (
          <div className="mt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-portfolio-textMuted">
              Tools &amp; Skills
            </p>
            <SkillIconRow skills={skills} />
          </div>
        )}
      </SectionShell>

      {/* Featured Projects */}
      {featuredProjects && featuredProjects.length > 0 && (
        <SectionShell className="pt-0">
          <div className="mb-6 flex items-center justify-between motion-safe:animate-slideUp">
            <h2 className="font-heading text-2xl font-black uppercase text-portfolio-text">
              Featured Work
            </h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/portfolio">View All →</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(featuredProjects as ProjectWithCategory[]).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </SectionShell>
      )}
    </>
  );
}
