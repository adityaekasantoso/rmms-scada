"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Radio,
  Radar,
  Search,
  Server,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import {
  SITES_DATA,
  getEquipmentCategoryCounts,
  getSiteStatusCategory,
} from "@/src/data/rmmsData";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

type SortKey = "icao" | "name" | "adjAvg" | "eqCount" | "status";
type StatusFilter = "all" | "normal" | "warning" | "alarm" | "off";
type FirFilter = "ALL" | "WIIF" | "WAAF";

const STATUS_BADGE: Record<string, string> = {
  normal: "border-[#22C55E]/70 bg-[#22C55E]/15 text-[#7EF9A3]",
  warning: "border-[#F97316]/70 bg-[#F97316]/15 text-[#FDBA74]",
  alarm: "border-[#EF4444]/80 bg-[#EF4444]/20 text-[#FCA5A5]",
  off: "border-[#64748B]/70 bg-[#64748B]/20 text-[#CBD5E1]",
};

const STATUS_ACCENT: Record<string, string> = {
  normal: "from-[#22C55E]/60 via-[#00D4FF]/30 to-transparent",
  warning: "from-[#F97316]/70 via-[#FFE875]/30 to-transparent",
  alarm: "from-[#EF4444]/80 via-[#F97316]/30 to-transparent",
  off: "from-[#64748B]/60 via-[#475569]/20 to-transparent",
};

export default function SitesDirectoryPage() {
  const [query, setQuery] = useState("");
  const [firFilter, setFirFilter] = useState<FirFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("icao");
  const [sortAsc, setSortAsc] = useState(true);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((prev) => !prev);
    else {
      setSortKey(key);
      setSortAsc(key === "icao" || key === "name");
    }
  };

  const summary = useMemo(() => {
    const total = SITES_DATA.length;
    const online = SITES_DATA.filter((s) => s.connectionStatus === "CONNECTED").length;
    const normal = SITES_DATA.filter((s) => getSiteStatusCategory(s) === "normal").length;
    const totalEq = SITES_DATA.reduce((acc, s) => acc + s.equipment.length, 0);
    const avgAdj =
      SITES_DATA.reduce((acc, s) => acc + (parseFloat(s.adjAvg.replace("%", "")) || 0), 0) /
      Math.max(total, 1);
    return { total, online, normal, totalEq, avgAdj: avgAdj.toFixed(1) };
  }, []);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = SITES_DATA.filter((site) => {
      const fir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
      if (firFilter !== "ALL" && fir !== firFilter) return false;
      const cat = getSiteStatusCategory(site);
      if (statusFilter !== "all" && cat !== statusFilter) return false;
      if (!q) return true;
      return (
        site.icao.toLowerCase().includes(q) ||
        site.iata.toLowerCase().includes(q) ||
        site.name.toLowerCase().includes(q) ||
        site.province.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "icao") cmp = a.icao.localeCompare(b.icao);
      else if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "adjAvg") {
        cmp =
          (parseFloat(a.adjAvg.replace("%", "")) || 0) -
          (parseFloat(b.adjAvg.replace("%", "")) || 0);
      } else if (sortKey === "eqCount") {
        cmp = a.equipment.length - b.equipment.length;
      } else {
        cmp = getSiteStatusCategory(a).localeCompare(getSiteStatusCategory(b));
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [query, firFilter, statusFilter, sortKey, sortAsc]);

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* Top Glassmorphic Telemetry Strip */}
      <div className="grid shrink-0 grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Registered Airport Nodes
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-white tabular-nums">
              {summary.total}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00FFFF]">
            <Server className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Central Link Online
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono">
              <span className="text-2xl font-bold text-[#7EF9A3] tabular-nums">
                {summary.online}
              </span>
              <span className="text-[11px] text-[#94A3B8]">/ {summary.total}</span>
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/15 text-[#7EF9A3]">
            <Wifi className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Monitored CNS Modules
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-[#00FFFF] tabular-nums">
              {summary.totalEq}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0080FF]/50 bg-[#0080FF]/15 text-[#00D4FF]">
            <Cpu className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              National Avg Readiness
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-[#FFE875] tabular-nums">
              {summary.avgAdj}%
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FFE875]/40 bg-[#FFE875]/10 text-[#FFE875]">
            <Activity className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Site Telemetry Card Grid */}
      <VtScadaHudCard
        title={`National Airport CNS Telemetry Grid (${rows.length} / ${SITES_DATA.length} Nodes)`}
        className="flex-1"
        rightSlot={
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#00D4FF]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ICAO, IATA, Airport..."
                className="h-6 w-44 rounded border border-[#00D4FF]/30 bg-[#020B1F]/70 pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] backdrop-blur-md focus:border-[#00FFFF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {(["ALL", "WIIF", "WAAF"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFirFilter(f)}
                className={`h-6 rounded border px-2 font-mono text-[10px] font-bold transition ${
                  firFilter === f
                    ? "border-[#00FFFF] bg-[#0080FF]/35 text-white shadow-[0_0_10px_rgba(0,212,255,0.3)]"
                    : "border-[#0D4A80]/70 bg-[#020B1F]/60 text-[#94A3B8] hover:border-[#00D4FF]/60 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}

            {(["all", "normal", "warning", "alarm", "off"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`h-6 rounded border px-2 text-[10px] font-semibold uppercase transition ${
                  statusFilter === s
                    ? "border-[#00FFFF] bg-[#00D4FF]/25 text-[#00FFFF]"
                    : "border-[#0D4A80]/70 bg-[#020B1F]/60 text-[#CBD5E1] hover:border-[#00D4FF]/60"
                }`}
              >
                {s}
              </button>
            ))}

            <div className="ml-1 hidden items-center gap-1 border-l border-[#0D4A80]/60 pl-2 sm:flex">
              <span className="text-[10px] text-[#64748B]">SORT:</span>
              {(
                [
                  { k: "icao", l: "ICAO" },
                  { k: "adjAvg", l: "AVAIL" },
                  { k: "eqCount", l: "UNITS" },
                ] as const
              ).map((item) => (
                <button
                  key={item.k}
                  type="button"
                  onClick={() => toggleSort(item.k)}
                  className={`h-6 rounded border px-1.5 font-mono text-[10px] ${
                    sortKey === item.k
                      ? "border-[#00D4FF] bg-[#005E78]/50 text-[#00FFFF]"
                      : "border-transparent text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {item.l} {sortKey === item.k ? (sortAsc ? "↑" : "↓") : ""}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto pr-1">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {rows.map((site) => {
              const fir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
              const cat = getSiteStatusCategory(site);
              const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
              const counts = getEquipmentCategoryCounts(site.equipment);
              const adjNum = Math.min(
                100,
                Math.max(0, parseFloat(site.adjAvg.replace("%", "")) || 0),
              );

              return (
                <Link
                  key={site.code}
                  href={`/sites/${site.code}`}
                  className="vt-glass-card group flex flex-col justify-between overflow-hidden p-3"
                >
                  {/* Top glowing status accent line */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                      STATUS_ACCENT[cat] ?? STATUS_ACCENT.off
                    }`}
                  />

                  {/* Header: ICAO + FIR + Status Pill */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-sm font-bold tracking-wide text-[#00FFFF] group-hover:text-white">
                          {site.icao}
                        </span>
                        <span className="font-mono text-[11px] text-[#94A3B8]">
                          / {site.iata}
                        </span>
                        <span className="rounded border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#00D4FF]">
                          {fir}
                        </span>
                      </div>
                      <h3 className="mt-0.5 truncate text-xs font-semibold text-white">
                        {site.name}
                      </h3>
                      <div className="truncate text-[10px] text-[#94A3B8]">
                        {site.province}
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${
                        STATUS_BADGE[cat] ?? STATUS_BADGE.off
                      }`}
                    >
                      {cat === "alarm" && (
                        <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                      )}
                      {cat}
                    </span>
                  </div>

                  {/* CNS Category Micro-Modules */}
                  <div className="my-2.5 grid grid-cols-3 gap-1.5">
                    <div className="rounded border border-[#00D4FF]/20 bg-[#020B1F]/55 px-2 py-1">
                      <div className="flex items-center justify-between text-[9px] text-[#94A3B8]">
                        <span>NAV</span>
                        <Radio className="h-2.5 w-2.5 text-[#00D4FF]" />
                      </div>
                      <div className="font-mono text-xs font-bold text-white tabular-nums">
                        {counts.NAV}
                      </div>
                    </div>
                    <div className="rounded border border-[#00D4FF]/20 bg-[#020B1F]/55 px-2 py-1">
                      <div className="flex items-center justify-between text-[9px] text-[#94A3B8]">
                        <span>COM</span>
                        <Wifi className="h-2.5 w-2.5 text-[#7EF9A3]" />
                      </div>
                      <div className="font-mono text-xs font-bold text-white tabular-nums">
                        {counts.COM}
                      </div>
                    </div>
                    <div className="rounded border border-[#00D4FF]/20 bg-[#020B1F]/55 px-2 py-1">
                      <div className="flex items-center justify-between text-[9px] text-[#94A3B8]">
                        <span>SURV</span>
                        <Radar className="h-2.5 w-2.5 text-[#FFE875]" />
                      </div>
                      <div className="font-mono text-xs font-bold text-white tabular-nums">
                        {counts.SURV}
                      </div>
                    </div>
                  </div>

                  {/* Availability Bar + Link Footer */}
                  <div>
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px] tabular-nums">
                      <span className="text-[#94A3B8]">
                        Raw: <span className="text-[#CBD5E1]">{site.rawAvg}</span>
                      </span>
                      <span className="font-bold text-[#00FFFF]">
                        Adj: {site.adjAvg}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#020B1F]/80">
                      <div
                        className={`h-full rounded-full transition-all ${
                          adjNum >= 95
                            ? "bg-gradient-to-r from-[#00D4FF] to-[#7EF9A3]"
                            : adjNum >= 80
                              ? "bg-gradient-to-r from-[#F97316] to-[#FFE875]"
                              : "bg-gradient-to-r from-[#EF4444] to-[#F97316]"
                        }`}
                        style={{ width: `${adjNum}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-[#00D4FF]/15 pt-1.5 text-[10px]">
                      <span
                        className={`inline-flex items-center gap-1 font-mono font-semibold ${
                          centralOff ? "text-[#FCA5A5]" : "text-[#7EF9A3]"
                        }`}
                      >
                        {centralOff ? (
                          <WifiOff className="h-3 w-3" />
                        ) : (
                          <Wifi className="h-3 w-3" />
                        )}
                        {centralOff ? "CENTRAL OFF" : "LINK UP"}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-mono text-[#00D4FF] group-hover:translate-x-0.5 group-hover:text-white transition">
                        INSPECT <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
