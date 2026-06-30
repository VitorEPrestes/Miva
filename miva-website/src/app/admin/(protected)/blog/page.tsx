import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="admin-page-title">Blog</h1>
        <Link
          href="/admin/blog/novo"
          className="admin-btn admin-btn-primary"
        >
          <Plus className="w-4 h-4" />
          Novo Post
        </Link>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Status</th>
                <th>Data</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[var(--color-text-secondary)]">
                    Nenhum post criado ainda.
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <div className="font-medium text-sm text-[var(--color-text-primary)]">{post.title}</div>
                      <div className="text-xs text-[var(--color-text-tertiary)]">{post.slug}</div>
                    </td>
                    <td>
                      {post.published ? (
                        <span className="admin-badge admin-badge-success">Publicado</span>
                      ) : (
                        <span className="admin-badge admin-badge-warning">Rascunho</span>
                      )}
                    </td>
                    <td className="text-sm text-[var(--color-text-secondary)]">
                      {formatDate(post.createdAt)}
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/blog/${post.id}`}
                          className="rounded-lg p-2 text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-accent-primary)]"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <form
                          action={async () => {
                            "use server";
                            const { prisma } = await import("@/lib/prisma");
                            await prisma.blogPost.delete({
                              where: { id: post.id },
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