import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helpText?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helpText, id, options, placeholder, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={id} className="text-sm font-semibold text-portfolio-text">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-xl border border-portfolio-surfaceDark bg-portfolio-background px-4 py-3 text-sm text-portfolio-text transition-colors appearance-none",
            "focus:border-portfolio-accent focus:outline-none focus:ring-2 focus:ring-portfolio-accent/25",
            error && "border-red-500",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" className="bg-portfolio-charcoal">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-portfolio-charcoal">
              {opt.label}
            </option>
          ))}
        </select>
        {helpText && !error && (
          <p className="text-xs text-portfolio-textMuted">{helpText}</p>
        )}
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };
