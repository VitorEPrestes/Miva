import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import { getContactServiceLabel } from "@/lib/contact";
import { Briefcase, Eye, FileText, Mail } from "lucide-react";

export default async function AdminDashboard() {
  const [blogCount, portfolioCount, unreadMessages, totalMessages] = await Promise.all([
    prisma.blogPost.count(),
    prisma.portfolioProject.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.contactMessage.count(),
  ]);

  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  const stats = [
    { label: "Posts no blog", value: blogCount, icon: FileText },
    { label: "Projetos", value: portfolioCount, icon: Briefcase },
    { label: "Mensagens", value: totalMessages, icon: Mail },
    { label: "Não lidas", value: unreadMessages, icon: Eye },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="admin-page-title">Dashboard</h1>
        <p className="admin-page-subtitle">Visão geral do site e das mensagens recebidas.</p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="admin-stat-card">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)]">
                <stat.icon className="h-6 w-6 text-[var(--color-accent-primary)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">{stat.value}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Mensagens recentes</h2>
          <Link href="/admin/mensagens" className="admin-btn admin-btn-secondary">
            Ver todas
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="text-sm text-[var(--color-text-secondary)]">Nenhuma mensagem recebida.</p>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((msg) => {
              const serviceLabel = getContactServiceLabel(msg.service);

              return (
                <div
                  key={msg.id}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[var(--color-text-primary)]">{msg.name}</span>
                    {!msg.read && <span className="admin-badge admin-badge-new">Nova</span>}
                    {serviceLabel && <span className="admin-badge">{serviceLabel}</span>}
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{msg.email}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-[var(--color-text-primary)]">{msg.message}</p>
                  <p className="mt-2 text-xs text-[var(--color-text-tertiary)]">
                    {formatDate(msg.createdAt)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
