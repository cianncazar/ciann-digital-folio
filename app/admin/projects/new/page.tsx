import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const metadata: Metadata = { title: "New Project" };

export default async function NewProjectPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  return (
    <>
      <AdminHeader title="New Project" />
      <div className="p-6 max-w-3xl">
        <ProjectForm project={null} categories={categories ?? []} />
      </div>
    </>
  );
}
