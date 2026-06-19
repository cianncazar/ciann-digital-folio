import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { ProfileForm } from "@/components/admin/ProfileForm";

export const metadata: Metadata = { title: "Edit Profile" };

export default async function AdminProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user?.id ?? "")
    .maybeSingle();

  return (
    <>
      <AdminHeader title="Edit Profile" />
      <div className="p-6 max-w-2xl">
        <ProfileForm profile={profile} />
      </div>
    </>
  );
}
