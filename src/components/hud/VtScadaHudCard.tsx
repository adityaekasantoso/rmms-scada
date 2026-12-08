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
    <section className={`vt-hud-panel vt-scanlines flex min-h-0 min-w-0 flex-col overflow-hidden px-3 py-2 ${className}`}>
      {/* 4 glowing robotic corner brackets */}
      <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#00FFFF]" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#00FFFF]" />

      {/* HUD Header Bar */}
      <div className="mb-2 flex shrink-0 items-center justify-between gap-2 border-b border-[#00FFFF]/20 pb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-1 shrink-0 bg-[#00FFFF]" />
          <h2 className="font-robotic truncate text-[12px] font-bold tracking-wider uppercase text-white">
            {title}
          </h2>
        </div>
        {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
      </div>

      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}
