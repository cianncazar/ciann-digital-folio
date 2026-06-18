import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { SkillManager } from "@/components/admin/SkillManager";

export const metadata: Metadata = { title: "Manage Skills" };

export default async function AdminSkillsPage() {
  const supabase = await createClient();
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("sort_order");

  return (
    <>
      <AdminHeader title="Skills & Tools" />
      <div className="p-6 max-w-2xl">
        <SkillManager skills={skills ?? []} />
      </div>
    </>
  );
}
