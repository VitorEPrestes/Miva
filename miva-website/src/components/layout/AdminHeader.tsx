"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { MobileSidebar } from "./AdminSidebar";

interface AdminHeaderProps {
  user: { name?: string | null; email?: string | null };
}

export function AdminHeader({ user }: AdminHeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="admin-header">
        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] lg:hidden"
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden lg:block">
          <p className="text-sm font-medium text-[var(--color-text-primary)]">Painel administrativo</p>
          <p className="text-xs text-[var(--color-text-tertiary)]">Gerencie mensagens, blog e portfólio</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
            <span className="text-sm font-semibold text-[var(--color-accent-primary)]">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              {user?.name || "Admin"}
            </p>
            <p className="text-xs text-[var(--color-text-tertiary)]">{user?.email}</p>
          </div>
        </div>
      </header>
      <MobileSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
