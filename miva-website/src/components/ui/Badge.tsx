import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono text-[10px] uppercase tracking-wider px-2 py-0.5",
        {
          "bg-[color:var(--color-bg-2)] text-[color:var(--color-fg-2)] border border-[color:var(--color-border)]": variant === "default",
          "bg-[color:var(--color-amber-1)] text-[color:var(--color-amber-7)] border border-[color:var(--color-amber-5)]": variant === "accent",
          "border border-[color:var(--color-border)] text-[color:var(--color-fg-3)]": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
