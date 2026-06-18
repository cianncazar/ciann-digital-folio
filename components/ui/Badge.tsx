import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "active" | "muted" | "accent";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-portfolio-charcoal text-portfolio-text",
  active: "bg-portfolio-accent text-portfolio-background",
  muted: "bg-portfolio-charcoal/65 text-portfolio-textMuted",
  accent: "bg-portfolio-accent/15 text-portfolio-accent border border-portfolio-accent/30",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1 text-xs font-bold",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
