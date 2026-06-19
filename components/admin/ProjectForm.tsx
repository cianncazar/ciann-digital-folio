"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { revalidatePublicPages } from "@/app/admin/actions";
import { projectSchema, type ProjectFormValues } from "@/lib/validators/project";
import { generateSlug } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { GalleryUploader, type GalleryItem } from "@/components/admin/GalleryUploader";
import type { Project, Category } from "@/types/portfolio";

interface ProjectFormProps {
  project?: Project | null;
  categories: Category[];
  initialImages?: { image_url: string; alt_text: string | null; caption: string | null }[];
}

export function ProjectForm({ project, categories, initialImages = [] }: ProjectFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [toolsInput, setToolsInput] = useState(project?.tools?.join(", ") ?? "");
  const [gallery, setGallery] = useState<GalleryItem[]>(
    initialImages.map((img) => ({
      image_url: img.image_url,
      alt_text: img.alt_text ?? "",
      caption: img.caption ?? "",
    }))
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project?.title ?? "",
      slug: project?.slug ?? "",
      category_id: project?.category_id ?? null,
      short_description: project?.short_description ?? "",
      content: project?.content ?? "",
      role: project?.role ?? "",
      tools: project?.tools ?? [],
      client_name: project?.client_name ?? "",
      project_year: project?.project_year ?? "",
      cover_image_url: project?.cover_image_url ?? "",
      live_url: project?.live_url ?? "",
      github_url: project?.github_url ?? "",
      figma_url: project?.figma_url ?? "",
      video_url: project?.video_url ?? "",
      is_featured: project?.is_featured ?? false,
      is_published: project?.is_published ?? false,
      sort_order: project?.sort_order ?? 0,
    },
  });

  const title = watch("title");

  // Auto-generate slug from title (only for new projects)
  useEffect(() => {
    if (!project && title) {
      setValue("slug", generateSlug(title));
    }
  }, [title, project, setValue]);

  async function onSubmit(values: ProjectFormValues) {
    setSaving(true);
    setServerError(null);
    const supabase = createClient();

    const toolsArray = toolsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...values,
      tools: toolsArray,
      category_id: values.category_id || null,
      updated_at: new Date().toISOString(),
    };

    let projectId: string | undefined = project?.id;
    let error;

    if (project?.id) {
      ({ error } = await supabase.from("projects").update(payload).eq("id", project.id));
    } else {
      const { data: inserted, error: insertError } = await supabase
        .from("projects")
        .insert(payload)
        .select("id")
        .single();
      error = insertError;
      projectId = inserted?.id;
    }

    if (error) {
      setSaving(false);
      setServerError(error.message);
      return;
    }

    // Sync gallery images: replace all existing with current list
    if (projectId) {
      await supabase.from("project_images").delete().eq("project_id", projectId);
      if (gallery.length > 0) {
        await supabase.from("project_images").insert(
          gallery.map((item, i) => ({
            project_id: projectId,
            image_url: item.image_url,
            alt_text: item.alt_text || null,
            caption: item.caption || null,
            sort_order: i,
          }))
        );
      }
    }

    setSaving(false);
    await revalidatePublicPages();
    router.push("/admin/projects");
    router.refresh();
  }

  async function handleDelete() {
    if (!project?.id) return;
    if (!confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    const supabase = createClient();
    await supabase.from("projects").delete().eq("id", project.id);
    router.push("/admin/projects");
    router.refresh();
  }

  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {/* Basic info */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="title"
          label="Title *"
          placeholder="My Awesome Project"
          error={errors.title?.message}
          {...register("title")}
        />
        <Input
          id="slug"
          label="Slug *"
          placeholder="my-awesome-project"
          helpText="Auto-generated from title. Must be lowercase."
          error={errors.slug?.message}
          {...register("slug")}
        />
      </div>

      <Controller
        name="category_id"
        control={control}
        render={({ field }) => (
          <Select
            id="category_id"
            label="Category"
            placeholder="Select a category"
            options={categoryOptions}
            error={errors.category_id?.message}
            value={field.value ?? ""}
            onChange={(e) => field.onChange(e.target.value || null)}
          />
        )}
      />

      <Textarea
        id="short_description"
        label="Short Description"
        placeholder="A brief overview (max 180 characters)"
        rows={3}
        helpText="Shown on project cards. Max 180 characters."
        error={errors.short_description?.message}
        {...register("short_description")}
      />

      <Textarea
        id="content"
        label="Full Content / Case Study (Markdown)"
        placeholder="## Overview&#10;Describe your project..."
        rows={12}
        helpText="Supports Markdown formatting."
        error={errors.content?.message}
        {...register("content")}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          id="role"
          label="Role"
          placeholder="UI/UX Designer"
          error={errors.role?.message}
          {...register("role")}
        />
        <Input
          id="project_year"
          label="Year"
          placeholder="2024"
          error={errors.project_year?.message}
          {...register("project_year")}
        />
        <Input
          id="client_name"
          label="Client"
          placeholder="Client name (optional)"
          error={errors.client_name?.message}
          {...register("client_name")}
        />
      </div>

      <Input
        id="tools"
        label="Tools Used"
        placeholder="Figma, React, Tailwind CSS"
        helpText="Comma-separated list"
        value={toolsInput}
        onChange={(e) => setToolsInput(e.target.value)}
      />

      <Controller
        name="cover_image_url"
        control={control}
        render={({ field }) => (
          <ImageUploader
            label="Cover Image"
            value={field.value ?? ""}
            onChange={field.onChange}
            storagePath="projects"
            helpText="Recommended aspect ratio 16:10 or 4:3."
            error={errors.cover_image_url?.message}
          />
        )}
      />

      <GalleryUploader
        label="Gallery Images"
        items={gallery}
        onChange={setGallery}
      />

      {/* External links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input id="live_url" label="Live URL" placeholder="https://..." error={errors.live_url?.message} {...register("live_url")} />
        <Input id="github_url" label="GitHub URL" placeholder="https://..." error={errors.github_url?.message} {...register("github_url")} />
        <Input id="figma_url" label="Figma URL" placeholder="https://..." error={errors.figma_url?.message} {...register("figma_url")} />
        <Input id="video_url" label="Video URL" placeholder="https://..." error={errors.video_url?.message} {...register("video_url")} />
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded accent-portfolio-accent"
            {...register("is_published")}
          />
          <span className="text-sm font-semibold text-portfolio-text">Published</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded accent-portfolio-accent"
            {...register("is_featured")}
          />
          <span className="text-sm font-semibold text-portfolio-text">Featured</span>
        </label>
      </div>

      <Input
        id="sort_order"
        type="number"
        label="Sort Order"
        helpText="Lower numbers appear first."
        {...register("sort_order", { valueAsNumber: true })}
      />

      {serverError && (
        <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">{serverError}</p>
      )}

      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Saving…" : project ? "Update Project" : "Create Project"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.back()}>
          Cancel
        </Button>
        {project && (
          <Button
            type="button"
            variant="danger"
            className="ml-auto"
            onClick={handleDelete}
          >
            Delete
          </Button>
        )}
      </div>
    </form>
  );
}
