"use client";

import React from "react";
import Link from "next/link";
import { Activity, AlertTriangle, TowerControl } from "lucide-react";

export function KpiTrioPanel({
  totalSites,
  normalSites,
  attentionSites,
  wiifCount,
  waafCount,
  unackedAlarms,
}: {
  totalSites: number;
  normalSites: number;
  attentionSites: number;
  wiifCount: number;
  waafCount: number;
  unackedAlarms: number;
}) {
  const readinessPct = Math.round((normalSites / Math.max(totalSites, 1)) * 100);
  const items = [
    {
      code: "NODES",
      label: "Total Sites",
      value: `${totalSites}`,
      subLabel: "FIR Scope",
      subValue: `${wiifCount} WIIF · ${waafCount} WAAF`,
      icon: TowerControl,
      accent: "text-[#00FFFF] border-[#00FFFF]/50 bg-[#00FFFF]/10",
      valColor: "text-white",
    },
    {
      code: "READY",
      label: "Operational",
      value: `${normalSites}`,
      subLabel: "CNS Readiness",
      subValue: `${readinessPct}% Nominal`,
      icon: Activity,
      accent: "text-[#7EF9A3] border-[#22C55E]/50 bg-[#22C55E]/10",
      valColor: "text-[#7EF9A3]",
    },
    {
      code: "ALERT",
      label: "Needs Triage",
      value: `${attentionSites}`,
      subLabel: "Unacked",
      subValue: `${unackedAlarms} Alarms`,
      icon: AlertTriangle,
      accent:
        unackedAlarms > 0
          ? "text-[#FCA5A5] border-[#EF4444]/60 bg-[#EF4444]/15"
          : "text-[#FFE875] border-[#FFE875]/50 bg-[#FFE875]/10",
      valColor: attentionSites > 0 ? "text-[#FCA5A5]" : "text-[#7EF9A3]",
    },
  ];

  return (
    <div className="grid h-full grid-cols-3 items-stretch gap-2">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="vt-glass-card flex flex-col items-center justify-between px-1.5 py-2 text-center"
          >
            <div
              className={`my-0.5 flex h-7 w-7 items-center justify-center rounded-full border ${item.accent}`}
            >
              <Icon className="h-3.5 w-3.5" />
            </div>
            <div className={`font-robotic text-lg font-bold leading-none tabular-nums ${item.valColor}`}>
              {item.value}
            </div>
            <span className="text-[9px] font-medium text-[#CBD5E1]">{item.label}</span>
            <div className="mt-1 w-full truncate border-t border-[#00D4FF]/20 pt-1 font-mono text-[9px] text-[#00FFFF] tabular-nums">
              {item.subValue}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FirComparisonChart({
  data,
}: {
  data: Array<{ label: string; wiif: number; waaf: number }>;
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between text-[9px] text-[#CBD5E1]">
        <span className="font-mono text-[#FFE875]">MOS 172 Target: 99%</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-mono">
            <span className="h-2 w-2 bg-[#7EF9A3] shadow-[0_0_6px_#7EF9A3]" /> WIIF
          </span>
          <span className="flex items-center gap-1 font-mono">
            <span className="h-2 w-2 bg-[#00D4FF] shadow-[0_0_6px_#00D4FF]" /> WAAF
          </span>
        </div>
      </div>

      <div className="relative mt-1 flex flex-1 items-end gap-3 border-b border-l border-[#00D4FF]/35 px-3 pb-1 pt-3">
        {/* Horizontal gridlines */}
        {[25, 50, 75].map((pct) => (
          <div
            key={pct}
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-[#0D4A80]/55"
            style={{ bottom: `${pct}%` }}
          />
        ))}
        {/* MOS 172 99% threshold line */}
        <div
          className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-[#FFE875]/60"
          style={{ bottom: "96%" }}
        />

        {data.map((group) => (
          <div
            key={group.label}
            className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
          >
            <div className="flex h-full w-full items-end justify-center gap-1.5">
              <div className="flex h-full w-4 flex-col items-center justify-end">
                <span className="mb-0.5 font-mono text-[8px] text-[#7EF9A3] tabular-nums">
                  {group.wiif}
                </span>
                <div
                  className="w-full bg-gradient-to-t from-[#22C55E]/70 to-[#7EF9A3] shadow-[0_0_8px_rgba(126,249,163,0.35)] transition-all"
                  style={{ height: `${Math.max(group.wiif, 6)}%` }}
                  title={`WIIF ${group.label}: ${group.wiif}%`}
                />
              </div>
              <div className="flex h-full w-4 flex-col items-center justify-end">
                <span className="mb-0.5 font-mono text-[8px] text-[#00FFFF] tabular-nums">
                  {group.waaf}
                </span>
                <div
                  className="w-full bg-gradient-to-t from-[#0080FF]/70 to-[#00FFFF] shadow-[0_0_8px_rgba(0,212,255,0.35)] transition-all"
                  style={{ height: `${Math.max(group.waaf, 6)}%` }}
                  title={`WAAF ${group.label}: ${group.waaf}%`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-4 text-center font-robotic text-[10px] font-bold tracking-wider text-[#E2E8F0]">
        {data.map((group) => (
          <span key={group.label}>{group.label}</span>
        ))}
      </div>
    </div>
  );
}

const RANK_BAR_COLORS = [
  "#00FFFF",
  "#7EF9A3",
  "#FFE875",
  "#00B8FF",
  "#FFD180",
];

export function SiteRankingBars({
  items,
}: {
  items: Array<{
    code: string;
    icao: string;
    label: string;
    score: number;
    display: string;
    unitCount?: number;
  }>;
}) {
  return (
    <div className="flex h-full flex-col justify-around gap-1 py-0.5">
      {items.map((item, idx) => {
        const color = RANK_BAR_COLORS[idx % RANK_BAR_COLORS.length];
        return (
          <Link
            key={item.code}
            href={`/sites/${item.code}`}
            className="group flex items-center gap-2 rounded border border-transparent px-1.5 py-0.5 transition hover:border-[#00D4FF]/40 hover:bg-[#005E78]/25"
          >
            <span className="w-10 shrink-0 font-mono text-[11px] font-bold text-[#00FFFF] group-hover:text-white">
              {item.icao}
            </span>
            <div className="relative h-3 flex-1 overflow-hidden border border-[#00D4FF]/30 bg-[#020B1F]/90">
              <div
                className="h-full transition-all"
                style={{
                  width: `${Math.max(Math.min(item.score, 100), 8)}%`,
                  background: `linear-gradient(90deg, ${color}88 0%, ${color} 100%)`,
                  boxShadow: `0 0 8px ${color}55`,
                }}
              />
            </div>
            {item.unitCount !== undefined && (
              <span className="hidden shrink-0 font-mono text-[9px] text-[#94A3B8] sm:inline">
                {item.unitCount}u
              </span>
            )}
            <span className="w-14 shrink-0 text-right font-mono text-[11px] font-bold text-white tabular-nums">
              {item.display}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export function CategoryDonutChart({
  slices,
  subtitle,
}: {
  slices: DonutSlice[];
  subtitle?: string;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const normalCount = slices.find((s) => s.label === "Normal")?.value ?? 0;
  const healthPct = Math.round((normalCount / total) * 100);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;

  const arcs = slices.reduce<
    Array<DonutSlice & { fraction: number; dashLength: number; dashOffset: number; end: number }>
  >((acc, slice) => {
    const start = acc.length > 0 ? acc[acc.length - 1].end : 0;
    const fraction = slice.value / total;
    const dashLength = fraction * circumference;
    const dashOffset = -start * circumference;
    acc.push({ ...slice, fraction, dashLength, dashOffset, end: start + fraction });
    return acc;
  }, []);

  return (
    <div className="flex h-full items-center justify-between gap-2.5 px-1">
      <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center">
        {/* Outer robotic dashed reticle */}
        <svg viewBox="0 0 100 100" className="vt-spin-slow pointer-events-none absolute inset-0 h-full w-full">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="transparent"
            stroke="rgba(0, 255, 255, 0.28)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
        </svg>

        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#020B1F"
            strokeWidth="12"
          />
          {arcs.map((arc) => (
            <circle
              key={arc.label}
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke={arc.color}
              strokeWidth="12"
              strokeDasharray={`${arc.dashLength} ${circumference}`}
              strokeDashoffset={arc.dashOffset}
            />
          ))}
        </svg>
        <div className="absolute flex flex-col items-center leading-none">
          <span className="font-robotic text-[12px] font-bold text-white tabular-nums">
            {healthPct}%
          </span>
          <span className="font-mono text-[8px] text-[#00D4FF] tabular-nums">
            {total}u
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {subtitle && (
          <div className="mb-1 truncate font-mono text-[8px] tracking-wider uppercase text-[#00D4FF]/80">
            {subtitle}
          </div>
        )}
        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
          {arcs.map((arc) => (
            <div key={arc.label} className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1 truncate text-[#CBD5E1]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: arc.color }}
                />
                <span className="truncate">{arc.label}</span>
              </span>
              <span
                className="shrink-0 font-mono font-bold tabular-nums"
                style={{ color: arc.color }}
              >
                {arc.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
