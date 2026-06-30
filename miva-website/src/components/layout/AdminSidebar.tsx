"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Mail,
  LogOut,
  X,
} from "lucide-react";
import { signOut } from "next-auth/react";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/mensagens", label: "Mensagens", icon: Mail },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/portfolio", label: "Portfólio", icon: Briefcase },
];

function SidebarNav({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div className="flex h-16 items-center gap-2.5 border-b border-[var(--color-border-subtle)] px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]">
          <span className="text-sm font-extrabold text-[var(--color-bg-primary)]">M</span>
        </div>
        <div>
          <p className="text-sm font-bold text-[var(--color-text-primary)]">MIVA</p>
          <p className="text-xs text-[var(--color-text-tertiary)]">Painel admin</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {sidebarLinks.map((link) => {
          const isActive =
            link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn("admin-sidebar-link", isActive && "is-active")}
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--color-border-subtle)] px-3 py-4">
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="admin-sidebar-link w-full border-none bg-transparent"
        >
          <LogOut className="h-5 w-5" />
          Sair
        </button>
      </div>
    </>
  );
}

export function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <SidebarNav />
    </aside>
  );
}

export function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/60"
        aria-label="Fechar menu"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 left-0 flex w-64 flex-col bg-[var(--color-bg-secondary)] border-r border-[var(--color-border-subtle)]">
        <div className="flex items-center justify-end px-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <SidebarNav onClose={onClose} />
      </aside>
    </div>
  );
}
