"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ThemeToggle";

interface SiteHeaderProps {
  avatarUrl?: string | null;
}

export function SiteHeader({ avatarUrl }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-portfolio-accent/10 bg-portfolio-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo / Name */}
        <Link
          href="/"
          className="font-heading text-sm font-bold uppercase tracking-widest text-portfolio-accent hover:text-portfolio-accentSoft transition-colors"
        >
          Ciann<span className="text-portfolio-text">.dev</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-pill px-4 py-2 text-xs font-bold transition-colors duration-150",
                  isActive
                    ? "bg-portfolio-accent text-portfolio-background"
                    : "bg-transparent text-portfolio-text hover:bg-portfolio-accentSoft hover:text-portfolio-background"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Avatar mark + theme toggle (desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <div className="h-9 w-9 rounded-full border-2 border-portfolio-accent bg-portfolio-surfaceDark flex items-center justify-center overflow-hidden">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt="Avatar"
                width={36}
                height={36}
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              <span className="text-xs font-bold text-portfolio-accent">CR</span>
            )}
          </div>
        </div>

        {/* Theme toggle + hamburger (mobile) */}
        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          className="text-portfolio-text hover:text-portfolio-accent focus-ring rounded-md p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="border-t border-portfolio-accent/10 bg-portfolio-charcoal md:hidden motion-safe:animate-slideDown">
          <nav className="flex flex-col p-4 gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-bold transition-colors",
                    isActive
                      ? "bg-portfolio-accent text-portfolio-background"
                      : "text-portfolio-text hover:bg-portfolio-surfaceDark"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
