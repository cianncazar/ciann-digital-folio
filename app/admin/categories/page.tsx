import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { CategoryManager } from "@/components/admin/CategoryManager";

export const metadata: Metadata = { title: "Manage Categories" };

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");

  return (
    <>
      <AdminHeader title="Categories" />
      <div className="p-6 max-w-2xl">
        <CategoryManager categories={categories ?? []} />
      </div>
    </>
  );
}
