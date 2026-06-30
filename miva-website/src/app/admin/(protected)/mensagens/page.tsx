import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { getContactServiceLabel } from "@/lib/contact";
import { MessageActions } from "@/components/admin/MessageActions";
import { Mail } from "lucide-react";

export default async function AdminMensagensPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const unreadCount = messages.filter((msg) => !msg.read).length;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="admin-page-title">Mensagens</h1>
          <p className="admin-page-subtitle">
            {messages.length === 0
              ? "Nenhuma mensagem recebida ainda."
              : `${messages.length} no total · ${unreadCount} não ${unreadCount === 1 ? "lida" : "lidas"}`}
          </p>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="admin-message-card flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-bg-elevated)]">
            <Mail className="h-7 w-7 text-[var(--color-accent-primary)]" />
          </div>
          <p className="text-[var(--color-text-primary)] font-medium">Caixa de entrada vazia</p>
          <p className="mt-2 max-w-md text-sm text-[var(--color-text-secondary)]">
            Quando alguém enviar o formulário de contato, a mensagem aparecerá aqui.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => {
            const serviceLabel = getContactServiceLabel(msg.service);

            return (
              <article
                key={msg.id}
                className={`admin-message-card ${!msg.read ? "admin-message-card--unread" : ""}`}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                        {msg.name}
                      </h2>
                      {!msg.read && <span className="admin-badge admin-badge-new">Nova</span>}
                      {serviceLabel && <span className="admin-badge">{serviceLabel}</span>}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--color-text-secondary)]">
                      <span>{msg.email}</span>
                      {msg.phone && <span>{msg.phone}</span>}
                      {msg.company && <span>{msg.company}</span>}
                    </div>

                    <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[var(--color-text-primary)]">
                      {msg.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                    <time
                      dateTime={msg.createdAt.toISOString()}
                      className="text-xs text-[var(--color-text-tertiary)]"
                    >
                      {formatDate(msg.createdAt)}
                    </time>
                    <MessageActions id={msg.id} read={msg.read} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
