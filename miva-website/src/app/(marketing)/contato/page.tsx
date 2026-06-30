"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { siteContact, siteOwner } from "@/lib/site";
import { CONTACT_SERVICE_OPTIONS } from "@/lib/contact";

const contactSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.enum(["", "sistema", "site", "integrado", "outro"]).optional(),
  message: z.string().min(10, "Mínimo de 10 caracteres"),
});

type ContactForm = z.infer<typeof contactSchema>;

const channels = [
  {
    icon: Phone,
    title: "Telefone / WhatsApp",
    value: siteContact.phone,
    href: siteContact.whatsappHref,
    external: true,
    note: "Forma mais rápida de falar comigo",
  },
  {
    icon: MapPin,
    title: "Localização",
    value: siteContact.location,
    note: "Atendo na região e também online",
  },
] as const;

export default function ContatoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactForm) => {
    try {
      setError(null);
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "Erro ao enviar mensagem");
      }

      setSubmitted(true);
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
    }
  };

  return (
    <>
      <PageHero
        label="Contato"
        title="Vamos"
        highlight="conversar"
        description="Tem um projeto em mente? Me chame no WhatsApp ou preencha o formulário. Retorno em até 24 horas úteis."
      />

      {/* Contact Form Section */}
      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            {/* Form */}
            <div className="card">
              <div className="mb-8">
                <h2 className="text-2xl font-medium text-[var(--color-text-primary)]">
                  Envie uma mensagem
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Preencha o formulário abaixo e entrarei em contato.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-6 rounded-lg border border-[var(--color-error)] bg-[var(--color-error)]/10 p-4"
                >
                  <p className="text-sm text-[var(--color-error)]">
                    {error}
                  </p>
                </div>
              )}

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-success)]/10">
                    <CheckCircle2 className="h-8 w-8 text-[var(--color-success)]" />
                  </div>
                  <h3 className="text-2xl font-medium text-[var(--color-text-primary)]">
                    Mensagem enviada!
                  </h3>
                  <p className="mt-3 text-body mx-auto max-w-md">
                    Obrigado pelo contato. Retornarei em até 24 horas úteis.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-secondary mt-8"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                      >
                        Nome *
                      </label>
                      <input
                        id="name"
                        placeholder="Seu nome completo"
                        className="input"
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-2 text-sm text-[var(--color-error)]" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        className="input"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-2 text-sm text-[var(--color-error)]" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                      >
                        Telefone
                      </label>
                      <input
                        id="phone"
                        placeholder="(11) 99999-9999"
                        className="input"
                        {...register("phone")}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                      >
                        Empresa
                      </label>
                      <input
                        id="company"
                        placeholder="Nome da empresa"
                        className="input"
                        {...register("company")}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                    >
                      Tipo de projeto
                    </label>
                    <select
                      id="service"
                      className="input"
                      defaultValue=""
                      {...register("service")}
                    >
                      <option value="">Selecione...</option>
                      {Object.entries(CONTACT_SERVICE_OPTIONS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[var(--color-text-secondary)]"
                    >
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      placeholder="Descreva seu projeto, problema ou ideia..."
                      className="textarea"
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-2 text-sm text-[var(--color-error)]" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-[var(--color-border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[var(--color-text-tertiary)]">
                      Ao enviar, você concorda em ser contatado por email.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-primary w-full sm:w-auto"
                      aria-busy={isSubmitting}
                    >
                      <span>{isSubmitting ? "Enviando..." : "Enviar mensagem"}</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {channels.map((channel) => (
                <div key={channel.title} className="card-minimal">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg-elevated)]">
                      <channel.icon className="h-5 w-5 text-[var(--color-accent-primary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                        {channel.title}
                      </h3>
                      {"href" in channel && channel.href ? (
                        <a
                          href={channel.href}
                          target={"external" in channel && channel.external ? "_blank" : undefined}
                          rel={"external" in channel && channel.external ? "noopener noreferrer" : undefined}
                          className="mt-1 block text-base text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-primary)]"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-base text-[var(--color-text-secondary)]">
                          {channel.value}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
                        {channel.note}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="card-minimal bg-[var(--color-bg-elevated)]">
                <div className="flex items-start gap-4">
                  <MessageSquare className="h-5 w-5 flex-shrink-0 text-[var(--color-accent-primary)]" />
                  <div>
                    <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                      Resposta direta
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                      Você fala direto com o {siteOwner.name}. Sem intermediários, sem robôs.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-4 border-t border-[var(--color-border-subtle)] pt-4">
                  <Clock className="h-5 w-5 flex-shrink-0 text-[var(--color-accent-primary)]" />
                  <div>
                    <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                      24h úteis
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                      Mensagens no fim de semana são respondidas na segunda-feira.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
