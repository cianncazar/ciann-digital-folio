import { z } from "zod";

export const profileSchema = z.object({
  display_name: z.string().min(1, "Display name is required"),
  headline: z.string().optional().or(z.literal("")),
  short_bio: z.string().optional().or(z.literal("")),
  full_bio: z.string().optional().or(z.literal("")),
  profile_image_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  avatar_image_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  resume_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  email: z.string().email("Must be a valid email").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  location: z.string().optional().or(z.literal("")),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
