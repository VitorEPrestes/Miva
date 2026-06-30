"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, MailOpen, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageActionsProps {
  id: string;
  read: boolean;
}

export function MessageActions({ id, read }: MessageActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<"read" | "delete" | null>(null);

  async function updateRead(nextRead: boolean) {
    setLoading("read");
    try {
      const response = await fetch(`/api/mensagens/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: nextRead }),
      });

      if (!response.ok) {
        throw new Error("Falha ao atualizar mensagem");
      }

      router.refresh();
    } catch {
      alert("Não foi possível atualizar a mensagem.");
    } finally {
      setLoading(null);
    }
  }

  async function deleteMessage() {
    if (!confirm("Excluir esta mensagem permanentemente?")) return;

    setLoading("delete");
    try {
      const response = await fetch(`/api/mensagens/${id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error("Falha ao excluir mensagem");
      }

      router.refresh();
    } catch {
      alert("Não foi possível excluir a mensagem.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!read ? (
        <button
          type="button"
          onClick={() => updateRead(true)}
          disabled={loading !== null}
          className="admin-btn admin-btn-secondary"
        >
          <Check className="h-4 w-4" />
          {loading === "read" ? "Salvando..." : "Marcar lida"}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => updateRead(false)}
          disabled={loading !== null}
          className="admin-btn admin-btn-secondary"
        >
          <MailOpen className="h-4 w-4" />
          {loading === "read" ? "Salvando..." : "Marcar não lida"}
        </button>
      )}
      <button
        type="button"
        onClick={deleteMessage}
        disabled={loading !== null}
        className={cn("admin-btn admin-btn-danger")}
      >
        <Trash2 className="h-4 w-4" />
        {loading === "delete" ? "Excluindo..." : "Excluir"}
      </button>
    </div>
  );
}
