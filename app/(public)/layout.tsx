import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { createPublicClient } from "@/lib/supabase/public";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createPublicClient();
  const [{ data: socialLinks }, { data: profile }] = await Promise.all([
    supabase.from("social_links").select("*").eq("is_visible", true).order("sort_order"),
    supabase.from("profiles").select("avatar_image_url").order("updated_at", { ascending: false }).limit(1).maybeSingle(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader avatarUrl={profile?.avatar_image_url ?? null} />
      <main className="flex-1">{children}</main>
      <SiteFooter socialLinks={socialLinks ?? []} />
    </div>
  );
}
