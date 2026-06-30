import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  Shield,
} from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { SectionHeading } from "@/components/marketing/FadeIn";
import { CtaSection } from "@/components/marketing/CtaSection";

export const metadata: Metadata = {
  title: "Serviços",
  description: "Sistemas e sites sob medida. Soluções simples para problemas reais.",
};

const services = [
  {
    icon: Code2,
    label: "Sistemas",
    title: "Sistemas de gestão",
    description:
      "Painéis administrativos que organizam seu negócio. Substituem planilhas bagunçadas e controles manuais. Tudo no lugar certo, com permissões para cada pessoa da equipe.",
    features: [
      "Painel administrativo completo",
      "Controle de acesso por usuário",
      "Cadastros personalizados",
      "Relatórios automáticos",
      "Exportação de dados",
    ],
    idealFor: [
      "Empresas que ainda usam planilhas para controlar processos importantes",
      "Negócios que precisam de mais de uma pessoa acessando os mesmos dados",
      "Quem quer ter uma visão geral do negócio e controle total sobre o que acontece",
    ],
  },
  {
    icon: Globe,
    label: "Sites",
    title: "Sites profissionais",
    description:
      "Sites rápidos, bonitos e que funcionam bem no celular. Feitos para apresentar seu trabalho e facilitar o contato com quem visita.",
    features: [
      "Design moderno e responsivo",
      "Carregamento rápido",
      "Formulários de contato",
      "Integração com WhatsApp",
      "Painel para editar conteúdo",
    ],
    idealFor: [
      "Profissionais e empresas que precisam de presença online séria",
      "Quem quer um site simples de manter, sem depender de plataforma engessada",
      "Negócios que querem facilitar o contato direto com clientes",
    ],
  },
];

const process = [
  {
    icon: Shield,
    title: "Mapeamento",
    description: "Entendemos seu problema, objetivos e restrições. Uma conversa para alinhar expectativas.",
  },
  {
    icon: CheckCircle2,
    title: "Proposta clara",
    description: "Documento detalhado com escopo e investimento. Sem surpresas.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    description: "Entregas incrementais com feedback constante. Você acompanha o progresso.",
  },
  {
    icon: Globe,
    title: "Entrega e suporte",
    description: "Deploy, documentação e suporte pós-lançamento. Seu sucesso é meu sucesso.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <PageHero
        label="Serviços"
        title="Soluções que"
        highlight="funcionam"
        description="Me especializo em sistemas e sites. Duas áreas, bem feitas: do painel administrativo ao site que traz clientes."
      >
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contato" className="btn btn-primary btn-lg">
            Solicitar orçamento
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="/sobre" className="btn btn-secondary btn-lg">
            Conhecer meu trabalho
          </Link>
        </div>
      </PageHero>

      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, i) => (
              <div
                key={service.label}
                className="card animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-bg-elevated)]">
                  <service.icon className="h-8 w-8 text-[var(--color-accent-primary)]" />
                </div>

                <span className="text-sm font-semibold text-[var(--color-accent-primary)]">
                  {service.label}
                </span>

                <h2 className="mt-3 text-3xl font-bold text-[var(--color-text-primary)]">
                  {service.title}
                </h2>

                <p className="mt-4 text-body">{service.description}</p>

                <ul className="mt-8 space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]"
                    >
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[var(--color-accent-primary)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-4 border-t border-[var(--color-border-subtle)] pt-6">
                  <div>
                    <div className="text-xs text-[var(--color-text-tertiary)]">Ideal para</div>
                    <ul className="mt-3 space-y-2">
                      {service.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/contato" className="btn btn-ghost mt-4">
                    Solicitar orçamento
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            label="Processo"
            title="Como"
            highlight="trabalhamos"
            description="Um processo transparente para entregar resultados de verdade."
          />

          <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <div
                key={step.title}
                className="relative animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="card-minimal h-full">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-bg-elevated)]">
                    <step.icon className="h-6 w-6 text-[var(--color-accent-primary)]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
