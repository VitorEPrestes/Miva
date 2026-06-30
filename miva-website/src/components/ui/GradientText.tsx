import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export function GradientText({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "text-[color:var(--color-amber-7)]",
        className
      )}
      {...props}
    />
  );
}
