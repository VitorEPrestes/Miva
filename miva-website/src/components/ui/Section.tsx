import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type SectionBackground = "canvas" | "canvas-2" | "canvas-3" | "white" | "gray" | "dark" | "dark-2";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: SectionBackground;
}

const bgMap: Record<SectionBackground, string> = {
  "canvas":   "bg-[color:var(--color-bg)] text-[color:var(--color-fg)]",
  "canvas-2": "bg-[color:var(--color-bg-2)] text-[color:var(--color-fg)]",
  "canvas-3": "bg-[color:var(--color-bg-3)] text-[color:var(--color-fg)]",
  "white":    "bg-[color:var(--color-bg)] text-[color:var(--color-fg)]",
  "gray":     "bg-[color:var(--color-bg-2)] text-[color:var(--color-fg)]",
  "dark":     "bg-[color:var(--color-ink-0)] text-[color:var(--color-fg)]",
  "dark-2":   "bg-[color:var(--color-bg)] text-[color:var(--color-fg)]",
};

export function Section({
  className,
  background = "canvas",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        bgMap[background],
        className
      )}
      {...props}
    />
  );
}
