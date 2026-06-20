import { Button } from "@/components/ui/Button";
import type { Profile, SocialLink } from "@/types/portfolio";

interface ContactSectionProps {
  profile: Profile;
  socialLinks: SocialLink[];
}

const socialIcons: Record<string, string> = {
  GitHub: "GH",
  LinkedIn: "LI",
  Behance: "Be",
  Dribbble: "Dr",
  Facebook: "Fb",
  Instagram: "Ig",
  Twitter: "Tw",
  Email: "@",
};

export function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  return (
    <section
      className="rounded-2xl border border-portfolio-accent/18 bg-portfolio-surface p-8 md:p-12"
      aria-label="Contact information"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        {/* Left: headline + email */}
        <div className="flex flex-col gap-4 motion-safe:animate-slideInLeft">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-textMuted">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl font-black uppercase leading-none text-portfolio-accent sm:text-4xl">
            Let&apos;s Work Together
          </h2>
          {profile.short_bio && (
            <p className="max-w-sm text-sm leading-relaxed text-portfolio-textMuted">
              {profile.short_bio}
            </p>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-base font-semibold text-portfolio-text hover:text-portfolio-accent transition-colors"
            >
              {profile.email}
            </a>
          )}
        </div>

        {/* Right: social links + CTA */}
        <div className="flex flex-col gap-5 motion-safe:animate-slideInRight" style={{ animationDelay: "120ms" }}>
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((sl, index) => (
                <a
                  key={sl.id}
                  href={sl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={sl.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-portfolio-charcoal text-xs font-bold text-portfolio-text hover:bg-portfolio-accent hover:text-portfolio-background transition-all duration-150 hover:scale-110 motion-safe:animate-scaleIn"
                  style={{ animationDelay: `${200 + index * 50}ms` }}
                  title={sl.label}
                >
                  {socialIcons[sl.label] ?? sl.label.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {profile.email && (
              <Button variant="primary" size="md" asChild>
                <a href={`mailto:${profile.email}`}>Send Email</a>
              </Button>
            )}
            {profile.resume_url && (
              <Button variant="secondary" size="md" asChild>
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                  Download Resume
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
