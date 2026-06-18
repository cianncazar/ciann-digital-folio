import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { SocialLinksManager } from "@/components/admin/SocialLinksManager";

export const metadata: Metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: socialLinks } = await supabase
    .from("social_links")
    .select("*")
    .order("sort_order");

  return (
    <>
      <AdminHeader title="Settings" />
      <div className="p-6 max-w-2xl">
        <h2 className="mb-6 font-heading text-lg font-bold text-portfolio-text">Social Links</h2>
        <SocialLinksManager socialLinks={socialLinks ?? []} />
      </div>
    </>
  );
}
