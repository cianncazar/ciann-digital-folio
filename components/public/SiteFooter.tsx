import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { getSocialIcon } from "@/lib/social-icon";
import type { SocialLink } from "@/types/portfolio";

interface SiteFooterProps {
  socialLinks?: SocialLink[];
}

export function SiteFooter({ socialLinks = [] }: SiteFooterProps) {
  return (
    <footer className="border-t border-portfolio-accent/10 bg-portfolio-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-portfolio-accent">
              {SITE_NAME}
            </p>
            <p className="mt-1 text-xs text-portfolio-textMuted">Digital Portfolio</p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-4" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-portfolio-textMuted hover:text-portfolio-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-4">
              {socialLinks.map((sl) => {
                const Icon = getSocialIcon(sl.label);
                return (
                  <a
                    key={sl.id}
                    href={sl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={sl.label}
                    className="text-portfolio-textMuted hover:text-portfolio-accent transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-portfolio-accent/10 pt-6 text-center">
          <p className="text-xs text-portfolio-oliveMuted">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
