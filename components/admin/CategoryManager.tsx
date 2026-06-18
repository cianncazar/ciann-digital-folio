"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categorySchema, type CategoryFormValues } from "@/lib/validators/category";
import { generateSlug } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { revalidatePublicPages } from "@/app/admin/actions";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Category } from "@/types/portfolio";

interface CategoryManagerProps {
  categories: Category[];
}

export function CategoryManager({ categories }: CategoryManagerProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } =
    useForm<CategoryFormValues>({
      resolver: zodResolver(categorySchema),
      defaultValues: { name: "", slug: "", description: "", sort_order: 0, is_active: true },
    });

  const nameValue = watch("name");

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setValue("name", v);
    if (!editingId) setValue("slug", generateSlug(v));
  }

  async function onSubmit(values: CategoryFormValues) {
    setSaving(true);
    setServerError(null);
    const supabase = createClient();

    let error;
    if (editingId) {
      ({ error } = await supabase.from("categories").update({ ...values, updated_at: new Date().toISOString() }).eq("id", editingId));
    } else {
      ({ error } = await supabase.from("categories").insert(values));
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

  function startEdit(cat: Category) {
    setEditingId(cat.id);
    setValue("name", cat.name);
    setValue("slug", cat.slug);
    setValue("description", cat.description ?? "");
    setValue("sort_order", cat.sort_order);
    setValue("is_active", cat.is_active);
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete category "${name}"?`)) return;
    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", id);
    await revalidatePublicPages();
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Existing categories */}
      <div>
        <h2 className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
          Existing Categories
        </h2>
        {categories.length > 0 ? (
          <div className="flex flex-col gap-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between rounded-xl border border-portfolio-accent/10 bg-portfolio-charcoal px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-portfolio-text">{cat.name}</span>
                  <span className="text-xs text-portfolio-oliveMuted">/{cat.slug}</span>
                  <Badge variant={cat.is_active ? "active" : "muted"}>
                    {cat.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => startEdit(cat)}>Edit</Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(cat.id, cat.name)}>Del</Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-portfolio-textMuted">No categories yet.</p>
        )}
      </div>

      {/* Add/Edit form */}
      <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5">
        <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
          {editingId ? "Edit Category" : "Add Category"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="cat_name"
              label="Name *"
              placeholder="UI/UX Design"
              error={errors.name?.message}
              {...register("name")}
              onChange={handleNameChange}
            />
            <Input
              id="cat_slug"
              label="Slug *"
              placeholder="ui-ux-design"
              error={errors.slug?.message}
              {...register("slug")}
            />
          </div>
          <Input
            id="cat_description"
            label="Description"
            placeholder="Optional description"
            error={errors.description?.message}
            {...register("description")}
          />
          <div className="flex items-center gap-4">
            <Input
              id="cat_sort_order"
              type="number"
              label="Sort Order"
              className="w-24"
              {...register("sort_order", { valueAsNumber: true })}
            />
            <label className="flex items-center gap-2 cursor-pointer pt-5">
              <input type="checkbox" className="h-4 w-4 rounded accent-portfolio-accent" {...register("is_active")} />
              <span className="text-sm font-semibold text-portfolio-text">Active</span>
            </label>
          </div>
          {serverError && (
            <p className="text-xs text-red-400">{serverError}</p>
          )}
          <div className="flex gap-3">
            <Button type="submit" variant="primary" size="sm" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Update" : "Add Category"}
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
