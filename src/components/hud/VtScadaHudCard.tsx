"use client";

import React from "react";

export function VtScadaHudCard({
  title,
  rightSlot,
  children,
  className = "",
}: {
  title: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`vt-hud-panel flex min-h-0 flex-col px-3 py-2 ${className}`}>
      {/* 4 glowing cyan corner brackets */}
      <span className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#00FFFF]" />

      {/* Header bar with azure square accent */}
      <div className="mb-1.5 flex shrink-0 items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-3 w-1.5 shrink-0 bg-[#0080FF]" />
          <h2 className="truncate text-[12px] font-bold tracking-wide text-white">
            {title}
          </h2>
        </div>
        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </div>

      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}
