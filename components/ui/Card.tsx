import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-accent/40 hover:shadow-lg hover:shadow-portfolio-accent/5",
        className
      )}
    >
      {children}
    </div>
  );
}
