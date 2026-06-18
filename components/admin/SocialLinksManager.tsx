"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { revalidatePublicPages } from "@/app/admin/actions";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { SocialLink } from "@/types/portfolio";

interface SocialLinksManagerProps {
  socialLinks: SocialLink[];
}

interface LinkForm {
  label: string;
  url: string;
  icon_name: string;
  sort_order: number;
}

const empty: LinkForm = { label: "", url: "", icon_name: "", sort_order: 0 };

export function SocialLinksManager({ socialLinks }: SocialLinksManagerProps) {
  const router = useRouter();
  const [form, setForm] = useState<LinkForm>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(field: keyof LinkForm, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSave() {
    if (!form.label || !form.url) {
      setError("Label and URL are required.");
      return;
    }
    setSaving(true);
    setError(null);
    const supabase = createClient();

    let err;
    if (editingId) {
      ({ error: err } = await supabase
        .from("social_links")
        .update({ ...form, updated_at: new Date().toISOString() })
        .eq("id", editingId));
    } else {
      ({ error: err } = await supabase.from("social_links").insert({ ...form, is_visible: true }));
    }

    setSaving(false);
    if (err) {
      setError(err.message);
    } else {
      setForm(empty);
      setEditingId(null);
      await revalidatePublicPages();
      router.refresh();
    }
  }

  function startEdit(sl: SocialLink) {
    setEditingId(sl.id);
    setForm({ label: sl.label, url: sl.url, icon_name: sl.icon_name ?? "", sort_order: sl.sort_order });
  }

  async function handleDelete(id: string, label: string) {
    if (!confirm(`Delete link "${label}"?`)) return;
    const supabase = createClient();
    await supabase.from("social_links").delete().eq("id", id);
    await revalidatePublicPages();
    router.refresh();
  }

  async function toggleVisible(sl: SocialLink) {
    const supabase = createClient();
    await supabase.from("social_links").update({ is_visible: !sl.is_visible }).eq("id", sl.id);
    await revalidatePublicPages();
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Existing links */}
      {socialLinks.length > 0 && (
        <div className="flex flex-col gap-2">
          {socialLinks.map((sl) => (
            <div
              key={sl.id}
              className="flex items-center justify-between rounded-xl border border-portfolio-accent/10 bg-portfolio-charcoal px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-portfolio-text">{sl.label}</p>
                <p className="text-xs text-portfolio-oliveMuted truncate max-w-xs">{sl.url}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => toggleVisible(sl)}>
                  {sl.is_visible ? "Hide" : "Show"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => startEdit(sl)}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(sl.id, sl.label)}>Del</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form */}
      <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5">
        <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-portfolio-textMuted">
          {editingId ? "Edit Link" : "Add Link"}
        </h3>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="sl_label"
              label="Label *"
              placeholder="GitHub"
              value={form.label}
              onChange={(e) => handleChange("label", e.target.value)}
            />
            <Input
              id="sl_icon"
              label="Icon Name"
              placeholder="github"
              value={form.icon_name}
              onChange={(e) => handleChange("icon_name", e.target.value)}
            />
          </div>
          <Input
            id="sl_url"
            label="URL *"
            placeholder="https://github.com/username"
            value={form.url}
            onChange={(e) => handleChange("url", e.target.value)}
          />
          <Input
            id="sl_sort"
            type="number"
            label="Sort Order"
            value={form.sort_order}
            onChange={(e) => handleChange("sort_order", parseInt(e.target.value) || 0)}
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <div className="flex gap-3">
            <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
              {saving ? "Saving…" : editingId ? "Update" : "Add Link"}
            </Button>
            {editingId && (
              <Button variant="secondary" size="sm" onClick={() => { setForm(empty); setEditingId(null); }}>
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
