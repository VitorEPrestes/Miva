"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Trigger = "mount" | "view";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Atraso em ms */
  delay?: number;
  /** mount = ao abrir a página | view = ao rolar até o elemento */
  trigger?: Trigger;
}

export function FadeIn({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  trigger = "view",
}: FadeInProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setShown(true);
      return;
    }

    if (trigger === "mount") {
      const id = window.setTimeout(() => setShown(true), 50);
      return () => window.clearTimeout(id);
    }

    const el = ref.current;
    if (!el) return;

    const show = () => setShown(true);

    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger]);

  return (
    <Tag
      ref={ref}
      className={cn("fade-in", shown && "fade-in--shown", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

interface SectionHeadingProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeading({
  label,
  title,
  highlight,
  description,
  className,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={cn(center && "mx-auto max-w-2xl text-center", className)}>
      {label && (
        <FadeIn trigger="view" delay={0}>
          <span className={cn("label", center && "mx-auto flex w-fit justify-center")}>
            {label}
          </span>
        </FadeIn>
      )}
      <FadeIn trigger="view" delay={80}>
        <h2 className={cn("heading-2", label ? "mt-4" : "")}>
          {title}
          {highlight && (
            <>
              <br />
              <span className="text-highlight">{highlight}</span>
            </>
          )}
        </h2>
      </FadeIn>
      {description && (
        <FadeIn trigger="view" delay={160}>
          <p className={cn("text-body mt-4", center && "mx-auto max-w-2xl")}>{description}</p>
        </FadeIn>
      )}
    </div>
  );
}

interface PageHeadingProps {
  label?: string;
  badge?: ReactNode;
  title: string;
  highlight: string;
  description?: string;
  center?: boolean;
  className?: string;
}

/** Hero de páginas internas */
export function PageHeading({
  label,
  badge,
  title,
  highlight,
  description,
  center = true,
  className,
}: PageHeadingProps) {
  return (
    <div className={cn(center && "text-center", className)}>
      {label && (
        <FadeIn trigger="mount" delay={0}>
          <span className={cn("label", center && "mx-auto flex w-fit justify-center")}>
            {label}
          </span>
        </FadeIn>
      )}
      {badge && (
        <FadeIn trigger="mount" delay={40}>
          <div className={cn(center && "flex justify-center", !label && "mb-0")}>{badge}</div>
        </FadeIn>
      )}
      <FadeIn trigger="mount" delay={100}>
        <h1 className={cn("heading-1", (label || badge) && "mt-6")}>
          {title}
          <br />
          <span className="text-highlight">{highlight}</span>
        </h1>
      </FadeIn>
      {description && (
        <FadeIn trigger="mount" delay={200}>
          <p className={cn("text-body mt-6", center && "mx-auto max-w-2xl")}>{description}</p>
        </FadeIn>
      )}
    </div>
  );
}
