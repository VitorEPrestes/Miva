"use client";

import { useEffect, useRef, useState } from "react";

export function GlowBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 40 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(!reduced && !coarse);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPos({ x, y });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="glow-orb h-72 w-72 opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,0.5) 0%, transparent 70%)",
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="glow-orb h-96 w-96 opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(251,146,60,0.4) 0%, transparent 70%)",
          right: "10%",
          top: "20%",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a2540_0%,_#0c1220_65%)]" />
    </div>
  );
}
