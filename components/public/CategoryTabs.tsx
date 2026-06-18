"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/portfolio";

interface CategoryTabsProps {
  categories: Category[];
}

export function CategoryTabs({ categories }: CategoryTabsProps) {
  const searchParams = useSearchParams();
  const activeSlug = searchParams.get("category") ?? "all";

  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter projects by category"
    >
      <Link
        href="/portfolio"
        role="tab"
        aria-selected={activeSlug === "all"}
        className={cn(
          "rounded-pill px-4 py-2 text-xs font-bold transition-colors duration-150",
          activeSlug === "all"
            ? "bg-portfolio-accent text-portfolio-background"
            : "bg-portfolio-charcoal text-portfolio-text hover:bg-portfolio-accentSoft hover:text-portfolio-background"
        )}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/portfolio?category=${cat.slug}`}
          role="tab"
          aria-selected={activeSlug === cat.slug}
          className={cn(
            "rounded-pill px-4 py-2 text-xs font-bold transition-colors duration-150",
            activeSlug === cat.slug
              ? "bg-portfolio-accent text-portfolio-background"
              : "bg-portfolio-charcoal text-portfolio-text hover:bg-portfolio-accentSoft hover:text-portfolio-background"
          )}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}
