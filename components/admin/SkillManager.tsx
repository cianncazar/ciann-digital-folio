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

  const { register, handleSubmit, setValue, reset, formState: { errors } } =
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
            <Input
              id="skill_name"
              label="Name *"
              placeholder="Figma"
              error={errors.name?.message}
              {...register("name")}
            />
            <Select
              id="skill_type"
              label="Type *"
              options={typeOptions}
              placeholder="Select type"
              error={errors.type?.message}
              {...register("type")}
            />
          </div>
          <Input
            id="skill_icon_url"
            label="Icon URL"
            placeholder="https://..."
            helpText="URL of the icon image (SVG or PNG)"
            error={errors.icon_url?.message}
            {...register("icon_url")}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="skill_color"
              label="Color Hex"
              placeholder="#EDEF0D"
              error={errors.color_hex?.message}
              {...register("color_hex")}
            />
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
