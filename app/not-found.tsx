import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="h-20 w-20 rounded-full border-2 border-portfolio-accent bg-portfolio-charcoal flex items-center justify-center">
        {/* TODO: Replace with avatar illustration once exported from Figma */}
        <span className="font-heading text-2xl font-black text-portfolio-accent">CR</span>
      </div>
      <div>
        <h1 className="font-heading text-6xl font-black text-portfolio-accent">404</h1>
        <p className="mt-2 text-lg font-semibold text-portfolio-text">Page Not Found</p>
        <p className="mt-1 text-sm text-portfolio-textMuted">
          This page doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Button asChild variant="primary">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
