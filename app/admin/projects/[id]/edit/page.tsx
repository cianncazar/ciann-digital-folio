import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const metadata: Metadata = { title: "Edit Project" };

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: project }, { data: categories }, { data: projectImages }] = await Promise.all([
    supabase.from("projects").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").eq("is_active", true).order("sort_order"),
    supabase.from("project_images").select("image_url, alt_text, caption").eq("project_id", id).order("sort_order"),
  ]);

  if (!project) notFound();

  return (
    <>
      <AdminHeader title={`Edit: ${project.title}`} />
      <div className="p-6 max-w-3xl">
        <ProjectForm project={project} categories={categories ?? []} initialImages={projectImages ?? []} />
      </div>
    </>
  );
}
