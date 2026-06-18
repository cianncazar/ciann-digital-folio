import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = { title: "Manage Projects" };

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*, categories(name)")
    .order("sort_order");

  return (
    <>
      <AdminHeader title="Projects" />
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-portfolio-textMuted">
            {projects?.length ?? 0} project{projects?.length !== 1 ? "s" : ""}
          </p>
          <Button asChild variant="primary" size="sm">
            <Link href="/admin/projects/new">+ New Project</Link>
          </Button>
        </div>

        {projects && projects.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-portfolio-accent/10">
            <table className="w-full text-sm">
              <thead className="border-b border-portfolio-accent/10 bg-portfolio-charcoal">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-portfolio-textMuted">Title</th>
                  <th className="px-4 py-3 text-left font-semibold text-portfolio-textMuted hidden sm:table-cell">Category</th>
                  <th className="px-4 py-3 text-left font-semibold text-portfolio-textMuted hidden md:table-cell">Year</th>
                  <th className="px-4 py-3 text-center font-semibold text-portfolio-textMuted">Status</th>
                  <th className="px-4 py-3 text-right font-semibold text-portfolio-textMuted">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-portfolio-accent/5 bg-portfolio-background">
                {projects.map((project) => {
                  const category = (project as any).categories;
                  return (
                    <tr key={project.id} className="hover:bg-portfolio-charcoal/50 transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-semibold text-portfolio-text">{project.title}</p>
                          <p className="text-xs text-portfolio-oliveMuted">{project.slug}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-portfolio-textMuted">
                        {category?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell text-portfolio-textMuted">
                        {project.project_year ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-1.5">
                          <Badge variant={project.is_published ? "active" : "muted"}>
                            {project.is_published ? "Live" : "Draft"}
                          </Badge>
                          {project.is_featured && <Badge variant="accent">★</Badge>}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button asChild variant="ghost" size="sm">
                          <Link href={`/admin/projects/${project.id}/edit`}>Edit</Link>
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-dashed border-portfolio-accent/20 p-8 text-center">
            <p className="font-semibold text-portfolio-textMuted">No projects yet</p>
            <p className="mt-1 text-xs text-portfolio-oliveMuted">
              Create your first project to get started.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
