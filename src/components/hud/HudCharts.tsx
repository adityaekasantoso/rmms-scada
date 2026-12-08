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
  const items = [
    {
      label: "Total Sites",
      value: `${totalSites}`,
      subLabel: "FIR Scope",
      subValue: `${wiifCount} WIIF / ${waafCount} WAAF`,
      icon: TowerControl,
      iconColor: "text-[#00D4FF] border-[#00D4FF]/60",
    },
    {
      label: "Operational",
      value: `${normalSites}`,
      subLabel: "Readiness",
      subValue: `${Math.round((normalSites / Math.max(totalSites, 1)) * 100)}% Normal`,
      icon: Activity,
      iconColor: "text-[#7EF9A3] border-[#22C55E]/60",
    },
    {
      label: "Needs Triage",
      value: `${attentionSites}`,
      subLabel: "Unacked",
      subValue: `${unackedAlarms} Alarms`,
      icon: AlertTriangle,
      iconColor: "text-[#EF4444] border-[#EF4444]/60",
    },
  ];

  return (
    <div className="grid h-full grid-cols-3 items-center gap-2">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="flex flex-col items-center text-center">
            <div
              className={`mb-1 flex h-8 w-8 items-center justify-center rounded-full border bg-[#001237]/70 ${item.iconColor}`}
            >
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-[10px] text-[#CBD5E1]">{item.label}</span>
            <div className="mt-0.5 w-full rounded-sm border border-[#00D4FF]/50 bg-[#001237]/80 px-1 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
              {item.value}
            </div>
            <span className="mt-1 text-[9px] text-[#94A3B8]">{item.subLabel}</span>
            <div className="mt-0.5 w-full truncate rounded-sm border border-[#0D4A80] bg-[#001237]/60 px-1 py-0.5 font-mono text-[10px] text-[#00D4FF] tabular-nums">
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
      <div className="flex items-center justify-end gap-3 text-[10px] text-[#CBD5E1]">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 bg-[#7EF9A3]" /> WIIF
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 bg-[#00B8FF]" /> WAAF
        </span>
      </div>

      <div className="relative mt-1 flex flex-1 items-end gap-4 border-b border-l border-[#0D4A80] px-4 pb-1 pt-2">
        {/* Horizontal gridlines */}
        {[25, 50, 75, 100].map((pct) => (
          <div
            key={pct}
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-[#0D4A80]/50"
            style={{ bottom: `${pct}%` }}
          />
        ))}

        {data.map((group) => (
          <div key={group.label} className="relative z-10 flex h-full flex-1 flex-col items-center justify-end">
            <div className="flex h-full w-full items-end justify-center gap-1.5">
              <div className="flex h-full w-4 flex-col justify-end">
                <div
                  className="w-full bg-[#7EF9A3] transition-all"
                  style={{ height: `${Math.max(group.wiif, 6)}%` }}
                  title={`WIIF ${group.label}: ${group.wiif}%`}
                />
              </div>
              <div className="flex h-full w-4 flex-col justify-end">
                <div
                  className="w-full bg-[#00B8FF] transition-all"
                  style={{ height: `${Math.max(group.waaf, 6)}%` }}
                  title={`WAAF ${group.label}: ${group.waaf}%`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-4 text-center text-[10px] font-medium text-[#CBD5E1]">
        {data.map((group) => (
          <span key={group.label}>{group.label}</span>
        ))}
      </div>
    </div>
  );
}

const RANK_BAR_COLORS = [
  "#00FFFF",
  "#FFE875",
  "#FFD180",
  "#0099FF",
  "#7EF9A3",
];

export function SiteRankingBars({
  items,
}: {
  items: Array<{ code: string; icao: string; label: string; score: number; display: string }>;
}) {
  return (
    <div className="flex h-full flex-col justify-around gap-1.5 py-0.5">
      {items.map((item, idx) => {
        const color = RANK_BAR_COLORS[idx % RANK_BAR_COLORS.length];
        return (
          <Link
            key={item.code}
            href={`/sites/${item.code}`}
            className="group flex items-center gap-2 hover:bg-[#0D4A80]/30 rounded px-1 py-0.5"
          >
            <span className="w-10 shrink-0 font-mono text-[11px] font-bold text-white group-hover:text-[#00FFFF]">
              {item.icao}
            </span>
            <div className="h-3.5 flex-1 overflow-hidden bg-[#001237]/90 border border-[#0D4A80]/60">
              <div
                className="h-full transition-all"
                style={{
                  width: `${Math.max(Math.min(item.score, 100), 8)}%`,
                  backgroundColor: color,
                }}
              />
            </div>
            <span className="w-14 shrink-0 text-right font-mono text-[11px] font-semibold text-white tabular-nums">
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

export function CategoryDonutChart({ slices }: { slices: DonutSlice[] }) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = 30;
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
    <div className="flex h-full items-center justify-between gap-2 px-1">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#001237"
            strokeWidth="15"
          />
          {arcs.map((arc) => (
            <circle
              key={arc.label}
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke={arc.color}
              strokeWidth="15"
              strokeDasharray={`${arc.dashLength} ${circumference}`}
              strokeDashoffset={arc.dashOffset}
            />
          ))}
        </svg>
        <span className="absolute font-mono text-[11px] font-bold text-white tabular-nums">
          {total}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
        {arcs.map((arc) => (
          <div key={arc.label} className="flex flex-col">
            <span className="flex items-center gap-1 font-medium text-[#E2E8F0]">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: arc.color }}
              />
              {arc.label}
            </span>
            <span
              className="pl-3 font-mono font-bold tabular-nums"
              style={{ color: arc.color }}
            >
              {Math.round(arc.fraction * 1000) / 10}% ({arc.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
