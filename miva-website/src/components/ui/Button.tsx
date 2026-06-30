import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-mono font-medium transition-colors focus:outline-none focus:ring-1 focus:ring-[color:var(--color-amber-7)] focus:ring-offset-1 focus:ring-offset-[color:var(--color-bg)] disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-[color:var(--color-amber-7)] text-[color:var(--color-ink-0)] hover:bg-[color:var(--color-amber-8)]":
              variant === "primary",
            "bg-[color:var(--color-bg-2)] text-[color:var(--color-fg)] hover:bg-[color:var(--color-bg-3)] border border-[color:var(--color-border)]":
              variant === "secondary",
            "border border-[color:var(--color-border)] text-[color:var(--color-fg-2)] hover:border-[color:var(--color-amber-7)] hover:text-[color:var(--color-amber-7)]":
              variant === "outline",
            "text-[color:var(--color-fg-2)] hover:text-[color:var(--color-fg)] hover:bg-[color:var(--color-bg-2)]": variant === "ghost",
          },
          {
            "px-3 py-1.5 text-[11px]": size === "sm",
            "px-4 py-2 text-[12px]": size === "md",
            "px-5 py-2.5 text-[12px]": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
export { Button };
