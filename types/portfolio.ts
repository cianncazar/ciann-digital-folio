import type { Database } from "./database";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type ProjectImage = Database["public"]["Tables"]["project_images"]["Row"];
export type Skill = Database["public"]["Tables"]["skills"]["Row"];
export type SocialLink = Database["public"]["Tables"]["social_links"]["Row"];
export type ContactMessage = Database["public"]["Tables"]["contact_messages"]["Row"];

export type ProjectWithCategory = Project & {
  categories: Category | null;
  project_images: ProjectImage[];
};

export type SkillType =
  | "design"
  | "frontend"
  | "backend"
  | "game-development"
  | "software"
  | "tool";
