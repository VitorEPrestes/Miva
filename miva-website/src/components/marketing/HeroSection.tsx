"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe,
  LayoutDashboard,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GlowBackground } from "./GlowBackground";
import { FadeIn } from "./FadeIn";

type Need = "sistema" | "site" | "integrado";

const needs: {
  id: Need;
  icon: typeof LayoutDashboard;
  label: string;
  title: string;
  description: string;
}[] = [
  {
    id: "sistema",
    icon: LayoutDashboard,
    label: "Organizar meu negócio",
    title: "Um painel que substitui planilhas",
    description:
      "Cadastros, relatórios e controle de quem acessa o quê. Tudo num lugar só, feito para a rotina da sua empresa.",
  },
  {
    id: "site",
    icon: Globe,
    label: "Ter presença online",
    title: "Um site que traz clientes",
    description:
      "Rápido no celular, fácil de encontrar no Google e com formulário ou WhatsApp para quem quiser falar com você.",
  },
  {
    id: "integrado",
    icon: Layers,
    label: "Site e sistema juntos",
    title: "Tudo conectado num só lugar",
    description:
      "Site na frente para seus clientes, painel por trás para você gerenciar. Uma solução completa, feita sob medida.",
  },
];

function PreviewPanel({ need }: { need: Need }) {
  if (need === "sistema") {
    return (
      <div className="animate-slide-up p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">Painel de vendas</span>
          <span className="badge badge-accent">Ao vivo</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Pedidos hoje", value: "24" },
            { label: "Em aberto", value: "7" },
            { label: "Faturamento", value: "R$ 12k" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-[var(--color-bg-tertiary)] p-3">
              <p className="text-xs text-[var(--color-text-tertiary)]">{stat.label}</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-accent-primary)]">{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[85, 62, 48, 71].map((w, i) => (
            <div key={i} className="flex items-center gap-3">
              <BarChart3 className="h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]" />
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-bg-elevated)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-warm)] transition-all duration-700"
                  style={{ width: `${w}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (need === "site") {
    return (
      <div className="animate-slide-up p-6">
        <div className="mb-4 overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]">
          <div className="flex items-center gap-1.5 border-b border-[var(--color-border-subtle)] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-error)] opacity-60" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-warning)] opacity-60" />
            <span className="h-2 w-2 rounded-full bg-[var(--color-success)] opacity-60" />
            <span className="ml-2 text-xs text-[var(--color-text-tertiary)]">seunegocio.com.br</span>
          </div>
          <div className="p-4 space-y-3">
            <div className="h-3 w-3/4 rounded bg-[var(--color-bg-elevated)]" />
            <div className="h-2 w-full rounded bg-[var(--color-bg-tertiary)]" />
            <div className="h-2 w-5/6 rounded bg-[var(--color-bg-tertiary)]" />
            <div className="mt-4 inline-flex rounded-lg bg-[var(--color-accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--color-bg-primary)]">
              Fale comigo
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-[var(--color-success)]">
          <CheckCircle2 className="h-4 w-4" />
          <span>Otimizado para Google e celular</span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-slide-up p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] p-3">
          <p className="mb-2 text-xs font-semibold text-[var(--color-text-tertiary)]">Site público</p>
          <div className="space-y-2">
            <div className="h-2 w-full rounded bg-[var(--color-bg-elevated)]" />
            <div className="h-2 w-4/5 rounded bg-[var(--color-bg-tertiary)]" />
            <div className="mt-2 h-6 w-20 rounded bg-[var(--color-accent-primary)] opacity-80" />
          </div>
        </div>
        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] p-3">
          <p className="mb-2 text-xs font-semibold text-[var(--color-text-tertiary)]">Painel admin</p>
          <div className="space-y-2">
            {[70, 55, 80].map((w, i) => (
              <div key={i} className="h-2 overflow-hidden rounded-full bg-[var(--color-bg-elevated)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent-primary)]"
                  style={{ width: `${w}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
        Clientes veem o site. Você gerencia tudo pelo painel.
      </p>
    </div>
  );
}

function HeroPreview({ need, active }: { need: Need; active: (typeof needs)[number] }) {
  return (
    <div className="relative lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:self-center">
      <div className="panel-preview">
        <div className="flex items-center gap-2 border-b border-[var(--color-border-subtle)] px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
          <span className="ml-2 text-xs font-medium text-[var(--color-text-tertiary)]">
            Prévia: {active.label}
          </span>
        </div>

        <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] px-6 py-4">
          <p key={need} className="animate-slide-up text-lg font-bold text-[var(--color-text-primary)]">
            {active.title}
          </p>
          <p
            key={`${need}-desc`}
            className="animate-slide-up mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]"
          >
            {active.description}
          </p>
        </div>

        <PreviewPanel key={need} need={need} />
      </div>

      <p className="mt-4 text-center text-xs text-[var(--color-text-tertiary)]">
        Ilustração interativa. O resultado final é personalizado para você.
      </p>
    </div>
  );
}

export function HeroSection() {
  const [selected, setSelected] = useState<Need>("sistema");
  const active = needs.find((n) => n.id === selected)!;

  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-16 lg:pt-32">
      <GlowBackground />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:grid-rows-[auto_auto_auto] lg:items-center lg:gap-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <FadeIn trigger="mount" delay={0}>
              <h1 className="heading-1">
                O que você
                <br />
                <span className="text-highlight">precisa resolver?</span>
              </h1>
            </FadeIn>
          </div>

          <HeroPreview need={selected} active={active} />

          <div className="lg:col-start-1 lg:row-start-2">
            <FadeIn trigger="mount" delay={280}>
              <div role="tablist" aria-label="Tipo de projeto" className="space-y-3">
                {needs.map((need) => (
                  <button
                    key={need.id}
                    type="button"
                    role="tab"
                    aria-selected={selected === need.id}
                    onClick={() => setSelected(need.id)}
                    className={cn(
                      "card card-interactive flex w-full items-center gap-4 p-4 text-left",
                      selected === need.id && "is-active"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                        selected === need.id
                          ? "bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)]"
                          : "bg-[var(--color-bg-elevated)] text-[var(--color-accent-primary)]"
                      )}
                    >
                      <need.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--color-text-primary)]">{need.label}</p>
                      <p className="mt-0.5 text-sm text-[var(--color-text-tertiary)]">{need.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-start-1 lg:row-start-3">
            <FadeIn trigger="mount" delay={380}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
                <Link href="/contato" className="btn btn-primary btn-lg">
                  Conversar sobre isso
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link href="/servicos" className="btn btn-secondary btn-lg">
                  Ver detalhes
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
