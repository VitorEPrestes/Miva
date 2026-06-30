import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { siteContact } from "@/lib/site";

const footerLinks = {
  servicos: [
    { href: "/servicos", label: "Sistemas de gestão" },
    { href: "/servicos", label: "Sites profissionais" },
  ],
  navegar: [
    { href: "/sobre", label: "Sobre" },
    { href: "/portfolio", label: "Portfólio" },
    { href: "/blog", label: "Blog" },
    { href: "/contato", label: "Contato" },
  ],
};

export function Footer() {
  return (
    <footer
      className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] lg:gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]">
                <span className="text-lg font-extrabold text-[var(--color-bg-primary)]">M</span>
              </div>
              <span className="text-lg font-bold text-[var(--color-text-primary)]">MIVA</span>
            </Link>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={siteContact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-sm font-semibold text-[var(--color-accent-primary)]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={siteContact.phoneHref}
                className="footer-link text-sm text-[var(--color-text-secondary)]"
              >
                <Phone className="h-4 w-4" />
                {siteContact.phone}
              </a>
              <Link href="/contato" className="footer-link text-sm text-[var(--color-text-secondary)]">
                Formulário de contato
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Serviços
            </h3>
            <ul className="space-y-3" aria-label="Serviços">
              {footerLinks.servicos.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="footer-link text-sm text-[var(--color-text-secondary)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Navegação
            </h3>
            <ul className="space-y-3" aria-label="Navegação">
              {footerLinks.navegar.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="footer-link text-sm text-[var(--color-text-secondary)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border-subtle)] py-8 md:flex-row md:items-center">
          <p className="text-sm text-[var(--color-text-tertiary)]">
            &copy; {new Date().getFullYear()} MIVA. Todos os direitos reservados.
          </p>
          <p className="text-sm text-[var(--color-text-tertiary)]">
            {siteContact.location} · Presencial ou remoto
          </p>
        </div>
      </div>
    </footer>
  );
}
