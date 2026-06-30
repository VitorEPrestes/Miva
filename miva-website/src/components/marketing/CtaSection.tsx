"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface CtaSectionProps {
  title?: string;
  highlight?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  hideSecondary?: boolean;
}

export function CtaSection({
  title = "Tem algo em",
  highlight = "mente?",
  description = "Vamos conversar. Sem compromisso. Eu entendo seu problema e te digo honestamente se posso ajudar.",
  primaryLabel = "Iniciar conversa",
  primaryHref = "/contato",
  secondaryLabel = "Ver trabalhos",
  secondaryHref = "/portfolio",
  hideSecondary = false,
}: CtaSectionProps) {
  return (
    <section className="relative section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-10 md:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-accent-soft)_0%,_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_color-mix(in_srgb,var(--color-accent-warm)_8%,transparent)_0%,_transparent_45%)]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <Sparkles className="mx-auto mb-2 h-10 w-10 animate-float-soft text-[var(--color-accent-primary)]" />
            <FadeIn trigger="view" delay={0}>
              <h2 className="heading-2">
                {title}
                <br />
                <span className="text-highlight">{highlight}</span>
              </h2>
            </FadeIn>
            <FadeIn trigger="view" delay={100}>
              <p className="text-body mt-4">{description}</p>
            </FadeIn>
            <FadeIn trigger="view" delay={200}>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href={primaryHref} className="btn btn-primary btn-lg">
                  {primaryLabel}
                  <ArrowRight className="h-5 w-5" />
                </Link>
                {!hideSecondary && secondaryLabel && secondaryHref && (
                  <Link href={secondaryHref} className="btn btn-secondary btn-lg">
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
