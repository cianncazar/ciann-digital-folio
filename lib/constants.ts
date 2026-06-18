export const SITE_NAME = "Ciann Renel Cazar";
export const SITE_TAGLINE = "Digital Portfolio";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const NAV_LINKS = [
  { label: "About Me", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contacts", href: "/contact" },
] as const;

export const DEFAULT_CATEGORIES = [
  { name: "UI/UX Design", slug: "ui-ux-design" },
  { name: "Graphic Design", slug: "graphic-design" },
  { name: "Game Development", slug: "game-development" },
  { name: "Web Development", slug: "web-development" },
  { name: "Others", slug: "others" },
] as const;

export const SKILL_TYPES = [
  "design",
  "frontend",
  "backend",
  "game-development",
  "software",
  "tool",
] as const;
