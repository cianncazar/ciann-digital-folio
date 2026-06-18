import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
  category_id: z.string().uuid("Please select a category").nullable().optional(),
  short_description: z
    .string()
    .max(180, "Short description must be 180 characters or less")
    .optional()
    .or(z.literal("")),
  content: z.string().optional().or(z.literal("")),
  role: z.string().optional().or(z.literal("")),
  tools: z.array(z.string()).optional(),
  client_name: z.string().optional().or(z.literal("")),
  project_year: z.string().optional().or(z.literal("")),
  cover_image_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  live_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  github_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  figma_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  video_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  is_featured: z.boolean(),
  is_published: z.boolean(),
  sort_order: z.number().int(),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;
