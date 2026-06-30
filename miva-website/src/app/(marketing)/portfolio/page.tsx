import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ExternalLink, FolderOpen } from "lucide-react";
import { PageHero } from "@/components/marketing/PageHero";
import { CtaSection } from "@/components/marketing/CtaSection";
import { EmptyState } from "@/components/marketing/EmptyState";

export const metadata: Metadata = {
  title: "Portfólio",
  description: "Projetos desenvolvidos. Sistemas e sites que funcionam de verdade.",
};

export default async function PortfolioPage() {
  const projects = await prisma.portfolioProject.findMany({
    where: { published: true },
    orderBy: { completedAt: "desc" },
  });

  return (
    <>
      <PageHero
        label="Portfólio"
        title="Trabalhos"
        highlight="realizados"
        description="Projetos que entregaram resultado real. Cada um representa um problema resolvido com tecnologia."
      />

      {/* Projects Grid */}
      <section className="relative section-padding">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {projects.length === 0 ? (
            <EmptyState
              icon={FolderOpen}
              title="Portfólio em construção"
              description="Estou preparando cases detalhados dos projetos. Enquanto isso, posso mostrar o ERP em desenvolvimento numa conversa."
              actionLabel="Conversar sobre um projeto"
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <article
                  key={project.id}
                  className="card group animate-fade-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {/* Project Image Placeholder */}
                  <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-xl bg-[var(--color-bg-elevated)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-7xl font-extrabold text-[var(--color-accent-primary)] opacity-20 transition-opacity group-hover:opacity-40">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="badge badge-accent">Destaque</span>
                      </div>
                    )}
                    {project.clientUrl && (
                      <a
                        href={project.clientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-bg-primary)]/80 backdrop-blur-sm opacity-0 transition-opacity group-hover:opacity-100"
                        aria-label={`Visitar ${project.clientName || 'site do cliente'}`}
                      >
                        <ExternalLink className="h-4 w-4 text-[var(--color-text-primary)]" />
                      </a>
                    )}
                  </div>

                  {/* Project Info */}
                  <div className="mb-4">
                    <span className="badge">{project.category}</span>
                  </div>

                  <h3 className="text-xl font-medium text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-[var(--color-text-secondary)] line-clamp-2">
                    {project.description}
                  </p>

                  {project.clientName && (
                    <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
                      <p className="text-xs text-[var(--color-text-tertiary)]">
                        Cliente: {project.clientName}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection
        title="Quer ver seu projeto"
        highlight="aqui?"
        description="Vamos criar algo juntos. Entre em contato e descubra como posso transformar sua ideia em realidade."
        primaryLabel="Iniciar projeto"
        hideSecondary
      />
    </>
  );
}
