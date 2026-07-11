import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Profile, Category } from "@/types/portfolio";

interface HeroProfileCardProps {
  profile: Profile;
  categories: Category[];
}

export function HeroProfileCard({ profile, categories }: HeroProfileCardProps) {
  const displayImage = profile.profile_image_url || profile.avatar_image_url;

  return (
    <section
      className="rounded-2xl border border-portfolio-accent/18 bg-portfolio-surface p-6 shadow-2xl md:p-10"
      aria-label="About Ciann Renel Cazar"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        {/* Profile photo */}
        <div className="flex justify-center md:flex-shrink-0 motion-safe:animate-slideInLeft">
          <div
            className="relative overflow-hidden bg-portfolio-charcoal"
            style={{
              width: 220,
              height: 300,
              borderRadius: "999px 999px 24px 24px",
              border: "2px solid #EDEF0D",
            }}
          >
            {displayImage ? (
              <Image
                src={displayImage}
                alt={`Profile photo of ${profile.display_name}`}
                fill
                className="object-cover"
                sizes="220px"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-portfolio-surfaceDark to-portfolio-charcoal pb-6">
                <span className="font-heading text-4xl font-black text-portfolio-accent/30">CR</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-5">
          {/* Label */}
          <p
            className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-text/60 motion-safe:animate-slideUp"
            style={{ animationDelay: "80ms" }}
          >
            Digital Portfolio
          </p>

          {/* Name */}
          <h1
            className="font-heading text-4xl font-black uppercase leading-none tracking-tight text-portfolio-accent sm:text-5xl md:text-6xl motion-safe:animate-slideUp"
            style={{ letterSpacing: "-0.02em", animationDelay: "160ms" }}
          >
            {profile.display_name}
          </h1>

          {/* Headline */}
          {profile.headline && (
            <p
              className="text-base font-semibold text-portfolio-text motion-safe:animate-slideUp"
              style={{ animationDelay: "240ms" }}
            >
              {profile.headline}
            </p>
          )}

          {/* Bio */}
          {profile.short_bio && (
            <p
              className="max-w-prose text-sm leading-relaxed text-portfolio-text/80 motion-safe:animate-slideUp"
              style={{ animationDelay: "320ms" }}
            >
              {profile.short_bio}
            </p>
          )}

          {/* Category pills */}
          {categories.length > 0 && (
            <div
              className="flex flex-wrap gap-2 motion-safe:animate-slideUp"
              style={{ animationDelay: "400ms" }}
            >
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/portfolio?category=${cat.slug}`}
                  className="rounded-pill bg-portfolio-charcoal px-3 py-1 text-xs font-bold text-portfolio-text hover:bg-portfolio-accent hover:text-portfolio-background transition-colors duration-150"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-3 pt-2 motion-safe:animate-slideUp"
            style={{ animationDelay: "480ms" }}
          >
            <Button asChild size="md" variant="primary">
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
            <Button asChild size="md" variant="secondary">
              <Link href="/contact">Contact Me</Link>
            </Button>
            {profile.resume_url && (
              <Button asChild size="md" variant="ghost" className="text-portfolio-text hover:text-portfolio-accent underline underline-offset-4">
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" download>
                  Download CV
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
