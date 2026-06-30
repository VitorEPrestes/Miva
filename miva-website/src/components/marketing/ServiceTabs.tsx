"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./FadeIn";

const services = [
  {
    id: "sistemas",
    icon: Code2,
    label: "Sistemas",
    title: "Organize seu negócio num painel",
    description:
      "Substitua planilhas e controles manuais por um sistema feito para a rotina da sua equipe. Cada pessoa vê só o que precisa.",
    features: ["Painel administrativo", "Controle de acesso", "Relatórios automáticos"],
    ideal: "Quem ainda usa planilhas para controlar processos importantes",
  },
  {
    id: "sites",
    icon: Globe,
    label: "Sites",
    title: "Presença online que gera contato",
    description:
      "Site rápido, bonito no celular e fácil de achar no Google. Com formulário ou WhatsApp para quem quiser falar com você.",
    features: ["Design moderno", "Otimizado para Google", "Formulários de contato"],
    ideal: "Profissionais e empresas que precisam de presença online séria",
  },
];

export function ServiceTabs() {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <section className="relative section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="O que eu faço"
          title="Duas especialidades,"
          highlight="explore cada uma"
          description="Clique nas abas para ver o que está incluso em cada serviço."
        />

        <div
          className="mx-auto mt-10 flex max-w-lg flex-col gap-2 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] p-2 sm:flex-row"
          role="tablist"
          aria-label="Serviços"
        >
          {services.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn("tab-btn", active === i && "is-active")}
            >
              <span className="flex items-center justify-center gap-2">
                <s.icon className="h-4 w-4" />
                {s.label}
              </span>
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-4xl" role="tabpanel" aria-label={service.title}>
          <div className="card overflow-hidden p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 lg:p-10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)]">
                  <service.icon className="h-6 w-6 text-[var(--color-accent-primary)]" />
                </div>
                <h3 key={service.id} className="heading-3 animate-slide-up">
                  {service.title}
                </h3>
                <p key={`${service.id}-desc`} className="mt-4 animate-slide-up text-body">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-success)]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] p-8 md:border-t-0 md:border-l lg:p-10">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-tertiary)]">
                    Ideal para
                  </p>
                  <p key={service.id} className="mt-3 animate-slide-up text-lg font-medium leading-relaxed text-[var(--color-text-primary)]">
                    {service.ideal}
                  </p>
                  <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
                    Na conversa inicial entendo seu caso e te passo uma proposta clara, sem surpresas.
                  </p>
                </div>
                <Link href="/contato" className="btn btn-primary mt-8 w-full sm:w-auto">
                  Quero saber mais
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
