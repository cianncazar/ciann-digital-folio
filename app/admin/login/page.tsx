import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin Login" };

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-portfolio-background px-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full border-2 border-portfolio-accent bg-portfolio-charcoal flex items-center justify-center">
            <span className="font-heading text-sm font-black text-portfolio-accent">CR</span>
          </div>
          <h1 className="font-heading text-2xl font-black uppercase text-portfolio-text">
            Admin Access
          </h1>
          <p className="mt-1 text-sm text-portfolio-textMuted">
            Sign in to manage your portfolio
          </p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
