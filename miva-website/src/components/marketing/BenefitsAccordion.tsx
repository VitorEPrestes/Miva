"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb, Sparkles, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./FadeIn";

const benefits = [
  {
    icon: Users,
    title: "Atendimento direto",
    summary: "Você fala com quem faz o projeto.",
    description:
      "Sem intermediários, sem ticket de suporte genérico. Quem entende do seu projeto é quem está construindo.",
  },
  {
    icon: Lightbulb,
    title: "Soluções honestas",
    summary: "Se não faz sentido, eu digo.",
    description:
      "Prefiro perder um projeto do que vender algo que você não precisa. Transparência desde o primeiro contato.",
  },
  {
    icon: Sparkles,
    title: "Atenção de verdade",
    summary: "Poucos projetos por vez.",
    description:
      "Trabalho com um projeto de cada vez quando possível. Seu projeto recebe foco total, não fila de espera.",
  },
];

export function BenefitsAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative section-padding bg-[radial-gradient(ellipse_at_bottom,_var(--color-accent-soft)_0%,_transparent_50%)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Por que comigo"
          title="Diferente de contratar"
          highlight="uma empresa grande"
          description="Toque para expandir cada ponto. Sem promessas exageradas, só como eu realmente trabalho."
        />

        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          {benefits.map((benefit, i) => {
            const isOpen = open === i;
            return (
              <div
                key={benefit.title}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-300",
                  isOpen
                    ? "border-[var(--color-accent-primary)] bg-[var(--color-bg-secondary)] shadow-[0_0_0_1px_var(--color-accent-ring)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-4 p-5 text-left"
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isOpen
                        ? "bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)]"
                        : "bg-[var(--color-bg-elevated)] text-[var(--color-accent-primary)]"
                    )}
                  >
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[var(--color-text-primary)]">{benefit.title}</p>
                    <p className="mt-0.5 text-sm text-[var(--color-text-tertiary)]">{benefit.summary}</p>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-[var(--color-text-tertiary)] transition-transform duration-300",
                      isOpen && "rotate-180 text-[var(--color-accent-primary)]"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-[4.75rem] text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
