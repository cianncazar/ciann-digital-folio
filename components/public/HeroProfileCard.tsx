import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Profile, Category } from "@/types/portfolio";

interface HeroProfileCardProps {
  profile: Profile;
  categories: Category[];
}

export function HeroProfileCard({ profile, categories }: HeroProfileCardProps) {
  // Main slot: profile photo first, avatar as fallback, CR as last resort
  const mainImage = profile.profile_image_url || profile.avatar_image_url;
  // Avatar corner: only when a profile photo is also present (avoid showing avatar twice)
  const cornerAvatar = profile.avatar_image_url && profile.profile_image_url
    ? profile.avatar_image_url
    : null;

  return (
    <section
      className="relative rounded-2xl border border-portfolio-accent/18 bg-portfolio-surface p-6 shadow-2xl md:p-10"
      aria-label="About Ciann Renel Cazar"
    >
      {/* Avatar — top-right corner, shown only when a profile photo also exists */}
      {cornerAvatar && (
        <div
          className="absolute right-4 top-4 z-10 overflow-hidden rounded-full border-2 border-portfolio-accent shadow-lg md:right-6 md:top-6"
          style={{ width: 80, height: 80 }}
        >
          <Image
            src={cornerAvatar}
            alt={`Avatar of ${profile.display_name}`}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
      )}

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        {/* Profile photo */}
        <div className="flex justify-center md:flex-shrink-0">
          <div
            className="relative overflow-hidden bg-portfolio-charcoal"
            style={{
              width: 220,
              height: 300,
              borderRadius: "999px 999px 24px 24px",
              border: "2px solid #EDEF0D",
            }}
          >
            {mainImage ? (
              <Image
                src={mainImage}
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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-textMuted">
            Digital Portfolio
          </p>

          {/* Name */}
          <h1
            className="font-heading text-4xl font-black uppercase leading-none tracking-tight text-portfolio-accent sm:text-5xl md:text-6xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            {profile.display_name}
          </h1>

          {/* Headline */}
          {profile.headline && (
            <p className="text-base font-semibold text-portfolio-textMuted">
              {profile.headline}
            </p>
          )}

          {/* Bio */}
          {profile.short_bio && (
            <p className="max-w-prose text-sm leading-relaxed text-portfolio-textMuted">
              {profile.short_bio}
            </p>
          )}

          {/* Category pills */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/portfolio?category=${cat.slug}`}
                  className="rounded-pill bg-portfolio-charcoal px-3 py-1 text-xs font-bold text-portfolio-text hover:bg-portfolio-accent hover:text-portfolio-background transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="md" variant="primary">
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
            <Button asChild size="md" variant="secondary">
              <Link href="/contact">Contact Me</Link>
            </Button>
            {profile.resume_url && (
              <Button asChild size="md" variant="ghost">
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
