"use client";

import { Activity, Cpu, Database, Globe, Terminal } from "lucide-react";

export function WorkPreview() {
  return (
    <div
      className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block"
      aria-hidden="true"
    >
      <div className="w-[min(540px,40vw)] border border-[color:var(--color-border)] bg-[color:var(--color-bg-2)]">
        {/* Window chrome - terminal style */}
        <div className="flex items-center justify-between border-b border-[color:var(--color-border)] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-ink-6)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-ink-6)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-ink-6)]" />
          </div>
          <span className="font-mono text-[10px] text-[color:var(--color-fg-5)]">
            miva | stack
          </span>
          <span className="font-mono text-[10px] text-[color:var(--color-fg-5)]">
            ─
          </span>
        </div>

        {/* Terminal content */}
        <div className="p-4 font-mono text-[11px]">
          <div className="mb-3 flex items-center gap-1.5 text-[color:var(--color-fg-4)]">
            <span className="text-[color:var(--color-amber-7)]">$</span>
            <span>miva --list</span>
          </div>

          <div className="space-y-1.5">
            <Row icon={Database} label="erp"    value="next · postgres · prisma" status="ok" />
            <Row icon={Globe}    label="site"   value="next · tailwind"          status="ok" />
            <Row icon={Cpu}      label="hw"     value="rpi · arduino"            status="ok" />
          </div>

          <div className="mt-4 border-t border-[color:var(--color-border)] pt-3 text-[color:var(--color-fg-3)]">
            <div className="flex items-center gap-1.5">
              <span className="text-[color:var(--color-amber-7)]">$</span>
              <span>miva --status</span>
            </div>
            <div className="mt-1.5 ml-3 text-[color:var(--color-fg-3)]">
              <div className="flex items-center gap-2">
                <span className="status-dot" />
                <span>aceitando projetos</span>
              </div>
              <div className="mt-1 text-[color:var(--color-fg-4)]">
                resposta em 24h uteis
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[color:var(--color-fg-4)]">
            <span className="text-[color:var(--color-amber-7)]">$</span>
            <span className="cursor">_</span>
          </div>
        </div>
      </div>

      {/* Floating terminal output */}
      <div className="absolute -left-32 top-12 w-44 anim-drift">
        <div className="border border-[color:var(--color-border)] bg-[color:var(--color-bg-2)] p-2.5">
          <div className="font-mono text-[10px] text-[color:var(--color-fg-5)]">
            // uptime
          </div>
          <div className="mt-1 font-mono text-[11px] text-[color:var(--color-amber-7)]">
            6 anos
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-[color:var(--color-fg-4)]">
            escrevendo codigo
          </div>
        </div>
      </div>

      <div className="absolute -left-20 bottom-16 w-52 anim-drift-alt">
        <div className="border border-[color:var(--color-border)] bg-[color:var(--color-bg-2)] p-2.5">
          <div className="font-mono text-[10px] text-[color:var(--color-fg-5)]">
            // entrega media
          </div>
          <div className="mt-1 font-mono text-[11px] text-[color:var(--color-amber-7)]">
            2 a 8 semanas
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] text-[color:var(--color-fg-4)]">
            <Activity className="h-2.5 w-2.5" />
            deploys a cada 2-3 dias
          </div>
        </div>
      </div>

      <div className="absolute -left-8 bottom-4 w-48 anim-drift">
        <div className="border border-[color:var(--color-border)] bg-[color:var(--color-bg-2)] p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[color:var(--color-fg-5)]">
              // sensor
            </span>
            <Terminal className="h-2.5 w-2.5 text-[color:var(--color-fg-5)]" />
          </div>
          <div className="mt-1 flex items-end gap-0.5">
            {[0.4, 0.7, 0.5, 0.85, 0.6, 0.75, 0.55, 0.9].map((h, i) => (
              <span
                key={i}
                className="block w-1 bg-[color:var(--color-amber-7)]"
                style={{ height: `${h * 10}px` }}
              />
            ))}
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-[color:var(--color-fg-4)]">
            rpi · gpio 17
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  status,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  status: "ok" | "off";
}) {
  return (
    <div className="flex items-center gap-2.5 border border-[color:var(--color-border)] px-2.5 py-1.5">
      <Icon className="h-3.5 w-3.5 text-[color:var(--color-fg-3)]" />
      <span className="text-[color:var(--color-fg-2)]">{label}</span>
      <span className="text-[color:var(--color-fg-5)]">:</span>
      <span className="text-[color:var(--color-fg-4)]">{value}</span>
      <span className="ml-auto font-mono text-[10px] text-[color:var(--color-green-4)]">
        [{status}]
      </span>
    </div>
  );
}
