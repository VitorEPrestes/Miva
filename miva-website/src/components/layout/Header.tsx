"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleMenu = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "glass" : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Link href="/" className="group flex items-center gap-2.5" aria-label="MIVA - Início">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] shadow-[0_4px_12px_-4px_rgba(56,189,248,0.5)]">
                <span className="text-lg font-extrabold text-[var(--color-bg-primary)]">M</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-[var(--color-text-primary)]">
                MIVA
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent-primary)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <span className="status-dot hidden lg:inline-flex">Disponível</span>
              <Link href="/contato" className="btn btn-primary hidden py-2.5 md:inline-flex">
                Falar comigo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-default)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent-primary)] hover:text-[var(--color-text-primary)] md:hidden"
                onClick={toggleMenu}
                aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-[var(--color-bg-primary)] px-6 pb-8 pt-24 transition-all duration-300 md:hidden",
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        )}
        aria-hidden={!mobileOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
      >
        <button
          type="button"
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-default)] text-[var(--color-text-secondary)]"
          onClick={toggleMenu}
          aria-label="Fechar menu"
        >
          <X size={20} />
        </button>

        <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="Navegação mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-semibold transition-all",
                isActive(link.href)
                  ? "bg-[var(--color-accent-soft)] text-[var(--color-accent-primary)]"
                  : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]"
              )}
              onClick={toggleMenu}
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-5 w-5 opacity-40" />
            </Link>
          ))}
        </nav>

        <Link href="/contato" className="btn btn-primary btn-lg w-full" onClick={toggleMenu}>
          Falar comigo
          <ArrowUpRight className="h-5 w-5" />
        </Link>
      </div>
    </>
  );
}
