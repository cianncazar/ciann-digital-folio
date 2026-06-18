import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: totalProjects },
    { count: publishedProjects },
    { count: draftProjects },
    { count: featuredProjects },
    { count: unreadMessages },
  ] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("is_published", true),
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("is_published", false),
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("is_featured", true),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("is_read", false),
  ]);

  const stats = [
    { label: "Total Projects", value: totalProjects ?? 0, href: "/admin/projects" },
    { label: "Published", value: publishedProjects ?? 0, href: "/admin/projects" },
    { label: "Drafts", value: draftProjects ?? 0, href: "/admin/projects" },
    { label: "Featured", value: featuredProjects ?? 0, href: "/admin/projects" },
    { label: "Unread Messages", value: unreadMessages ?? 0, href: "#" },
  ];

  return (
    <>
      <AdminHeader title="Dashboard" />
      <div className="p-6">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-black text-portfolio-accent">{stat.value}</p>
              <p className="mt-1 text-xs text-portfolio-textMuted">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Button asChild variant="primary" size="md">
              <Link href="/admin/projects/new">+ New Project</Link>
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href="/admin/profile">Edit Profile</Link>
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href="/admin/categories">Categories</Link>
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href="/admin/skills">Skills</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
