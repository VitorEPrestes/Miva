"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquare, Rocket, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./FadeIn";

const steps = [
  {
    icon: MessageSquare,
    title: "Conversa",
    description:
      "Você me conta o problema, como funciona hoje e o que gostaria de melhorar. Posso mostrar exemplos para você ter uma ideia do que posso fazer. Sem compromisso.",
    detail: "Pode ser por email, call ou WhatsApp, no seu ritmo.",
  },
  {
    icon: Target,
    title: "Proposta clara",
    description:
      "Documento simples: o que será feito, quanto custa e como será entregue. Sem letras miúdas.",
    detail: "Se não fizer sentido, eu digo antes de cobrar qualquer coisa.",
  },
  {
    icon: Rocket,
    title: "Entrega em etapas",
    description:
      "Você vê o progresso aos poucos, não só no final. Pode dar feedback no caminho.",
    detail:
      "Dependendo do projeto, você já pode começar a usar e migrar aos poucos enquanto eu desenvolvo o restante.",
  },
  {
    icon: CheckCircle2,
    title: "Suporte depois",
    description:
      "Precisou de ajuste depois de entregue? Estou aqui para ajudar.",
    detail: "Não some após o pagamento. Relacionamento de longo prazo.",
  },
];

export function ProcessInteractive() {
  const [active, setActive] = useState(0);
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] section-padding">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Como funciona"
          title="Do primeiro contato à"
          highlight="entrega"
          description="Clique em cada etapa para entender o que acontece. Processo simples e transparente."
        />

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="mb-2 flex justify-between text-xs font-medium text-[var(--color-text-tertiary)]">
            <span>Etapa {active + 1} de {steps.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-2">
          <div className="space-y-3" role="tablist" aria-label="Etapas do processo">
            {steps.map((step, i) => (
              <button
                key={step.title}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={cn("step-btn", active === i && "is-active")}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors",
                    active === i
                      ? "bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)]"
                      : "bg-[var(--color-bg-elevated)] text-[var(--color-text-tertiary)]"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-text-primary)]">{step.title}</p>
                  <p className="mt-1 text-sm text-[var(--color-text-tertiary)] line-clamp-1">
                    {step.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="card flex flex-col justify-center p-8 lg:p-10" role="tabpanel">
            <div key={active} className="animate-slide-up">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)]">
                {(() => {
                  const Icon = steps[active].icon;
                  return <Icon className="h-7 w-7 text-[var(--color-accent-primary)]" />;
                })()}
              </div>
              <h3 className="heading-3">{steps[active].title}</h3>
              <p className="mt-4 text-body">{steps[active].description}</p>
              <p className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
                {steps[active].detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
