import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helpText?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helpText, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={id} className="text-sm font-semibold text-portfolio-text">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-xl border border-portfolio-surfaceDark bg-portfolio-background px-4 py-3 text-sm text-portfolio-text placeholder:text-portfolio-oliveMuted transition-colors resize-y min-h-[100px]",
            "focus:border-portfolio-accent focus:outline-none focus:ring-2 focus:ring-portfolio-accent/25",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/25",
            className
          )}
          {...props}
        />
        {helpText && !error && (
          <p className="text-xs text-portfolio-textMuted">{helpText}</p>
        )}
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
