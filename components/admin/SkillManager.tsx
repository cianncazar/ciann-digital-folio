"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skillSchema, type SkillFormValues } from "@/lib/validators/skill";
import { createClient } from "@/lib/supabase/client";
import { revalidatePublicPages } from "@/app/admin/actions";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { getSkillIcon } from "@/lib/skill-icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SKILL_TYPES } from "@/lib/constants";
import type { Skill } from "@/types/portfolio";

interface SkillManagerProps {
  skills: Skill[];
}

const typeOptions = SKILL_TYPES.map((t) => ({ value: t, label: t }));

export function SkillManager({ skills }: SkillManagerProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } =
    useForm<SkillFormValues>({
      resolver: zodResolver(skillSchema),
      defaultValues: { name: "", type: "tool", icon_url: "", color_hex: "", sort_order: 0, is_visible: true },
    });

  async function onSubmit(values: SkillFormValues) {
    setSaving(true);
    setServerError(null);
    const supabase = createClient();

    let error;
    if (editingId) {
      ({ error } = await supabase.from("skills").update({ ...values, updated_at: new Date().toISOString() }).eq("id", editingId));
    } else {
      ({ error } = await supabase.from("skills").insert(values));
    }

    setSaving(false);
    if (error) {
      setServerError(error.message);
    } else {
      reset();
      setEditingId(null);
      await revalidatePublicPages();
      router.refresh();
    }
  }

  function startEdit(skill: Skill) {
    setEditingId(skill.id);
    setValue("name", skill.name);
    setValue("type", skill.type);
    setValue("icon_url", skill.icon_url ?? "");
    setValue("color_hex", skill.color_hex ?? "");
    setValue("sort_order", skill.sort_order);
    setValue("is_visible", skill.is_visible);
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete skill "${name}"?`)) return;
    const supabase = createClient();
    await supabase.from("skills").delete().eq("id", id);
    await revalidatePublicPages();
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Existing skills */}
      <div>
        <h2 className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
          Existing Skills
        </h2>
        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center gap-2 rounded-xl border border-portfolio-accent/10 bg-portfolio-charcoal px-3 py-2"
              >
                <span className="text-sm font-semibold text-portfolio-text">{skill.name}</span>
                <Badge variant="muted">{skill.type}</Badge>
                {!skill.is_visible && <Badge variant="muted">Hidden</Badge>}
                <Button variant="ghost" size="sm" onClick={() => startEdit(skill)}>✎</Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(skill.id, skill.name)}>×</Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-portfolio-textMuted">No skills yet.</p>
        )}
      </div>

      {/* Add/Edit form */}
      <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5">
        <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
          {editingId ? "Edit Skill" : "Add Skill"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <Input
                  id="skill_name"
                  label="Name *"
                  placeholder="Figma"
                  error={errors.name?.message}
                  {...register("name")}
                />
              </div>
              {/* Live icon preview — updates as you type */}
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-portfolio-accent/20 bg-portfolio-background mb-0.5"
                title="Matched icon"
              >
                {(() => {
                  const Icon = getSkillIcon(watch("name") ?? "");
                  return Icon
                    ? <Icon className="h-5 w-5 text-portfolio-accent" />
                    : <span className="text-xs font-bold text-portfolio-oliveMuted">?</span>;
                })()}
              </div>
            </div>
            <Select
              id="skill_type"
              label="Type *"
              options={typeOptions}
              placeholder="Select type"
              error={errors.type?.message}
              {...register("type")}
            />
          </div>
          <ImageUploader
            label="Icon Image (optional — overrides auto icon)"
            value={watch("icon_url") ?? ""}
            onChange={(url) => setValue("icon_url", url, { shouldValidate: true })}
            storagePath="skills"
            helpText="Upload a custom SVG or PNG only if the auto icon doesn't match."
            error={errors.icon_url?.message}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-portfolio-text">Color</span>
              <label className="flex w-fit cursor-pointer items-center gap-3 rounded-xl border border-portfolio-accent/20 bg-portfolio-background px-3 py-2 transition-colors hover:border-portfolio-accent/50">
                <div
                  className="h-6 w-6 flex-shrink-0 rounded-md border border-white/10"
                  style={{ backgroundColor: watch("color_hex") || "#cccccc" }}
                />
                <span className="font-mono text-sm text-portfolio-text">
                  {watch("color_hex") || "Pick a color"}
                </span>
                <input
                  type="color"
                  value={watch("color_hex") || "#cccccc"}
                  onChange={(e) => setValue("color_hex", e.target.value, { shouldValidate: true })}
                  className="sr-only"
                />
              </label>
              {errors.color_hex?.message && (
                <p className="text-xs text-red-400">{errors.color_hex.message}</p>
              )}
            </div>
            <Input
              id="skill_sort_order"
              type="number"
              label="Sort Order"
              {...register("sort_order", { valueAsNumber: true })}
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded accent-portfolio-accent" {...register("is_visible")} />
            <span className="text-sm font-semibold text-portfolio-text">Visible on site</span>
          </label>
          {serverError && <p className="text-xs text-red-400">{serverError}</p>}
          <div className="flex gap-3">
            <Button type="submit" variant="primary" size="sm" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Update" : "Add Skill"}
            </Button>
            {editingId && (
              <Button type="button" variant="secondary" size="sm" onClick={() => { reset(); setEditingId(null); }}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
