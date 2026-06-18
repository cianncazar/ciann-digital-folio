import { z } from "zod";

export const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  type: z.string().min(1, "Skill type is required"),
  icon_url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  color_hex: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex color")
    .optional()
    .or(z.literal("")),
  sort_order: z.number().int(),
  is_visible: z.boolean(),
});

export type SkillFormValues = z.infer<typeof skillSchema>;
