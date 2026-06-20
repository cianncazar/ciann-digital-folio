import type { Metadata } from "next";
import { Suspense } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import { CategoryTabs } from "@/components/public/CategoryTabs";
import { ProjectGrid } from "@/components/public/ProjectGrid";
import { SectionShell } from "@/components/public/SectionShell";
import type { ProjectWithCategory } from "@/types/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Browse all projects by Ciann Renel Cazar across UI/UX design, graphic design, game development, and web development.",
};

interface PortfolioPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const { category } = await searchParams;
  const supabase = createPublicClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  let query = supabase
    .from("projects")
    .select("*, categories(*), project_images(*)")
    .eq("is_published", true)
    .order("sort_order");

  if (category && category !== "all") {
    const { data: catData } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", category)
      .single();
    const cat = catData as { id: string } | null;
    if (cat) {
      query = query.eq("category_id", cat.id);
    }
  }

  const { data: projects } = await query;

  return (
    <SectionShell>
      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-portfolio-textMuted motion-safe:animate-slideUp">
          My Work
        </p>
        <h1
          className="font-heading text-4xl font-black uppercase text-portfolio-text sm:text-5xl motion-safe:animate-slideUp"
          style={{ animationDelay: "80ms" }}
        >
          Portfolio
        </h1>
      </div>

      {/* Category filters */}
      <Suspense>
        <div className="mb-8">
          <CategoryTabs categories={categories ?? []} />
        </div>
      </Suspense>

      {/* Project grid */}
      <ProjectGrid projects={(projects as ProjectWithCategory[]) ?? []} />
    </SectionShell>
  );
}
