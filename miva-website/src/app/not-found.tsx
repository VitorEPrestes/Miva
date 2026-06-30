import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-bg-elevated)_0%,_var(--color-bg-primary)_70%)]" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <span className="heading-1 text-highlight">404</span>
          </div>

          {/* Title */}
          <h1 className="heading-2">
            Página não{" "}
            <span className="text-highlight">encontrada</span>
          </h1>

          {/* Description */}
          <p className="text-body mt-6">
            A página que você está procurando não existe ou foi movida. 
            Vamos te ajudar a encontrar o que precisa.
          </p>

          {/* Actions */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/" className="btn btn-primary btn-lg">
              <Home className="h-5 w-5" />
              Voltar ao início
            </Link>
            <Link href="/contato" className="btn btn-secondary btn-lg">
              <Search className="h-5 w-5" />
              Entrar em contato
            </Link>
          </div>

          {/* Suggestions */}
          <div className="mt-16">
            <p className="text-sm text-[var(--color-text-tertiary)]">
              Ou explore nossas seções:
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
              <Link href="/servicos" className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-primary)]">
                Serviços
              </Link>
              <span className="text-[var(--color-border-default)]">·</span>
              <Link href="/portfolio" className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-primary)]">
                Portfólio
              </Link>
              <span className="text-[var(--color-border-default)]">·</span>
              <Link href="/blog" className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-primary)]">
                Blog
              </Link>
              <span className="text-[var(--color-border-default)]">·</span>
              <Link href="/sobre" className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-primary)]">
                Sobre
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
