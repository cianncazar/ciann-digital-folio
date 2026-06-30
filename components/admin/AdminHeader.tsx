"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

interface AdminHeaderProps {
  title?: string;
}

export function AdminHeader({ title }: AdminHeaderProps) {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-portfolio-accent/10 bg-portfolio-charcoal px-6">
      {title && (
        <h1 className="font-heading text-base font-bold text-portfolio-text">{title}</h1>
      )}
      <div className="ml-auto flex items-center gap-3">
        <ThemeToggle />
        <button
          onClick={handleSignOut}
          className="text-xs font-semibold text-portfolio-textMuted hover:text-portfolio-accent transition-colors focus-ring rounded-md px-2 py-1"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}
