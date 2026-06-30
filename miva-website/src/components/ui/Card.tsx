import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, hover = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "admin-card",
          hover && "transition-colors hover:border-[var(--color-border-default)]",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";
export { Card };
