import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  children?: ReactNode;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref = "/contato",
  children,
}: EmptyStateProps) {
  return (
    <div className="empty-state mx-auto max-w-2xl">
      <div className="empty-state-icon">
        <Icon className="h-10 w-10 text-[var(--color-accent-primary)]" aria-hidden />
      </div>
      <h2 className="heading-3">{title}</h2>
      <p className="text-body mt-4">{description}</p>
      {children}
      {actionLabel && (
        <Link href={actionHref} className="btn btn-primary mt-8">
          {actionLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
