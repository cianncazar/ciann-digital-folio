import type { Metadata } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import { ContactSection } from "@/components/public/ContactSection";
import { SectionShell } from "@/components/public/SectionShell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ciann Renel Cazar for collaborations, freelance work, or just to say hello.",
};

export default async function ContactPage() {
  const supabase = createPublicClient();

  const [{ data: profile }, { data: socialLinks }] = await Promise.all([
    supabase.from("profiles").select("*").order("updated_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("social_links").select("*").eq("is_visible", true).order("sort_order"),
  ]);

  if (!profile) {
    return (
      <SectionShell>
        <p className="text-portfolio-textMuted">Contact information not yet configured.</p>
      </SectionShell>
    );
  }

  return (
    <SectionShell>
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-portfolio-textMuted">
          Say Hello
        </p>
        <h1 className="font-heading text-4xl font-black uppercase text-portfolio-text sm:text-5xl">
          Contacts
        </h1>
      </div>
      <ContactSection profile={profile} socialLinks={socialLinks ?? []} />
    </SectionShell>
  );
}
