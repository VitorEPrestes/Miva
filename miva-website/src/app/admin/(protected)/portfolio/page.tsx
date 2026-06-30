import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminPortfolioPage() {
  const projects = await prisma.portfolioProject.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="admin-page-title">Portfólio</h1>
        <Link href="/admin/portfolio/novo" className="admin-btn admin-btn-primary">
          <Plus className="w-4 h-4" />
          Novo Projeto
        </Link>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Projeto</th>
                <th>Categoria</th>
                <th>Status</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[var(--color-text-secondary)]">
                    Nenhum projeto criado ainda.
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="font-medium text-sm text-[var(--color-text-primary)]">{project.title}</div>
                      <div className="text-xs text-[var(--color-text-tertiary)]">{project.slug}</div>
                    </td>
                    <td>
                      <span className="admin-badge">{project.category}</span>
                    </td>
                    <td>
                      {project.published ? (
                        <span className="admin-badge admin-badge-success">Publicado</span>
                      ) : (
                        <span className="admin-badge admin-badge-warning">Rascunho</span>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/portfolio/${project.id}`}
                          className="rounded-lg p-2 text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-accent-primary)]"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <form
                          action={async () => {
                            "use server";
                            const { prisma } = await import("@/lib/prisma");
                            await prisma.portfolioProject.delete({
                              where: { id: project.id },
                            });
                          }}
                        >
                          <button
                            type="submit"
                            className="rounded-lg p-2 text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-error)]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}