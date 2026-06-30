import { Metadata } from "next";
import { Code, Globe, Layers } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { SectionHeading } from "@/components/marketing/FadeIn";
import { CtaSection } from "@/components/marketing/CtaSection";
import { siteContact, siteOwner } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: `Conheça ${siteOwner.name}, desenvolvedor de ${siteOwner.age} anos em ${siteContact.locationShort}. Experiência real construindo um ERP completo.`,
};

const stack = [
  { icon: Code, label: "Sistemas web", meta: "Painéis administrativos sob medida" },
  { icon: Globe, label: "Sites", meta: "Rápidos, responsivos e otimizados" },
];

const reasons = [
  {
    number: "01",
    title: "Atendimento direto",
    description: "Você fala comigo, não com um atendente. Quem entende do projeto é quem faz.",
  },
  {
    number: "02",
    title: "Proposta clara",
    description: "Na conversa, explico o que será feito e quanto custa. Sem surpresas escondidas.",
  },
  {
    number: "03",
    title: "Honestidade",
    description: "Se não for o momento certo ou se não fizer sentido, eu digo. Prefiro isso a vender algo que você não precisa.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        label="Sobre mim"
        title={`Oi, sou ${siteOwner.name}`}
        highlight={`tenho ${siteOwner.age} anos`}
        description={`Desenvolvedor independente em ${siteContact.locationShort}. Construo sistemas e sites com foco em resolver problemas de verdade.`}
      />

      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                center={false}
                label="Quem sou eu"
                title="Poucos projetos,"
                highlight="muita profundidade"
              />
              <div className="mt-8 space-y-6 text-body">
                <p>
                  Sou o {siteOwner.name}, tenho {siteOwner.age} anos e moro em{" "}
                  {siteContact.location}. Trabalho como desenvolvedor independente pela MIVA.
                </p>
                <p>
                  Não tenho dezenas de projetos no currículo. Tenho{" "}
                  <strong className="font-medium text-[var(--color-text-primary)]">
                    um sistema grande
                  </strong>
                  : um ERP completo para uma empresa, onde passa praticamente tudo: frota,
                  lucro, documentos e a operação inteira do negócio.
                </p>
                <p>
                  É desse trabalho diário que tiro a experiência para ajudar outras empresas:
                  sair da planilha, organizar processos e ter tudo num lugar só.
                </p>
                <p>
                  Prefiro assumir poucos clientes por vez e entregar bem feito. Seu projeto não
                  fica na fila de uma fábrica de software.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)]">
                  <Layers className="h-6 w-6 text-[var(--color-accent-primary)]" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary)]">
                  Projeto em andamento
                </p>
                <h3 className="mt-3 text-xl font-semibold text-[var(--color-text-primary)]">
                  ERP completo para uma empresa
                </h3>
                <p className="mt-4 text-body">
                  Um sistema sob medida que centraliza a operação: controle de frota, indicadores
                  de lucro, gestão de documentos e rotinas do dia a dia. Tudo conectado num
                  painel administrativo.
                </p>
                <div className="mt-6 flex items-center gap-4 border-t border-[var(--color-border-subtle)] pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-bg-elevated)]">
                    <span className="text-xl font-extrabold text-[var(--color-accent-primary)]">
                      V
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-[var(--color-text-primary)]">
                      {siteOwner.name} · MIVA
                    </div>
                    <div className="text-sm text-[var(--color-text-tertiary)]">
                      {siteContact.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="O que faço"
            title="Duas frentes,"
            highlight="bem feitas"
            description="Sistemas de gestão e sites profissionais, sempre pensando no que faz sentido para quem usa no dia a dia."
          />

          <div className="mx-auto mt-20 grid max-w-2xl gap-6 sm:grid-cols-2">
            {stack.map((item, i) => (
              <div
                key={item.label}
                className="card-minimal animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-bg-elevated)]">
                  <item.icon className="h-6 w-6 text-[var(--color-accent-primary)]" />
                </div>
                <h3 className="text-lg font-medium text-[var(--color-text-primary)]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-tertiary)]">{item.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Por que trabalhar comigo"
            title="Diferente de"
            highlight="contratar uma empresa"
          />

          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {reasons.map((item, i) => (
              <div
                key={item.number}
                className="card animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-6 text-5xl font-bold text-[var(--color-accent-primary)] opacity-20">
                  {item.number}
                </div>
                <h3 className="text-xl font-medium text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-body">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Como trabalho"
            title="Foco total"
            highlight="em cada cliente"
          />
          <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="heading-3 stat-value">1</div>
              <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                ERP completo em produção
              </div>
            </div>
            <div className="text-center">
              <div className="heading-3 stat-value">24h</div>
              <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                tempo de resposta
              </div>
            </div>
            <div className="text-center">
              <div className="heading-3 stat-value">Direto</div>
              <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                você fala com quem faz
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Quer marcar"
        highlight="uma conversa?"
        description="Me conte o que sua empresa precisa. Podemos conversar sem compromisso e ver se faz sentido trabalharmos juntos."
        hideSecondary
      />
    </>
  );
}
