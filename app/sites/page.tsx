"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Search, X } from "lucide-react";
import {
  SITES_DATA,
  getEquipmentCategoryCounts,
  getSiteStatusCategory,
} from "@/src/data/rmmsData";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

type SortKey = "icao" | "name" | "fir" | "adjAvg" | "eqCount" | "status";
type StatusFilter = "all" | "normal" | "warning" | "alarm" | "off";
type FirFilter = "ALL" | "WIIF" | "WAAF";

const STATUS_BADGE: Record<string, string> = {
  normal: "border-[#22C55E] bg-[#22C55E]/15 text-[#7EF9A3]",
  warning: "border-[#F97316] bg-[#F97316]/15 text-[#FDBA74]",
  alarm: "border-[#EF4444] bg-[#EF4444]/20 text-[#FCA5A5]",
  off: "border-[#64748B] bg-[#64748B]/20 text-[#CBD5E1]",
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
      setSortAsc(true);
    }
  };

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
      else if (sortKey === "fir") {
        const fa = a.icao.startsWith("WA") ? "WAAF" : "WIIF";
        const fb = b.icao.startsWith("WA") ? "WAAF" : "WIIF";
        cmp = fa.localeCompare(fb);
      } else if (sortKey === "adjAvg") {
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
      <VtScadaHudCard
        title={`National Airport CNS Directory (${rows.length} / ${SITES_DATA.length} Sites)`}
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
                className="h-6 w-44 rounded-sm border border-[#0D4A80] bg-[#001237] pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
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
                className={`h-6 rounded-sm border px-2 font-mono text-[10px] font-bold ${
                  firFilter === f
                    ? "border-[#00FFFF] bg-[#005E78] text-white"
                    : "border-[#0D4A80] bg-[#001237] text-[#94A3B8] hover:text-white"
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
                className={`h-6 rounded-sm border px-2 text-[10px] font-semibold uppercase ${
                  statusFilter === s
                    ? "border-[#00FFFF] bg-[#0080FF]/35 text-[#00FFFF]"
                    : "border-[#0D4A80] bg-[#001237] text-[#CBD5E1] hover:border-[#00D4FF]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase tracking-wider text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("icao")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    ICAO / IATA <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("name")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Airport Site <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("fir")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    FIR <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-2">Link Status</th>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("eqCount")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    CNS Units (NAV/COM/SURV) <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-2">Raw Avg</th>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("adjAvg")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Adj Avg <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleSort("status")}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    State <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {rows.map((site) => {
                const fir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
                const cat = getSiteStatusCategory(site);
                const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
                const counts = getEquipmentCategoryCounts(site.equipment);

                return (
                  <tr key={site.code} className="hover:bg-[#0D4A80]/30">
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono font-bold">
                      <Link
                        href={`/sites/${site.code}`}
                        className="text-[#00FFFF] hover:underline"
                      >
                        {site.icao}
                      </Link>{" "}
                      <span className="text-[#94A3B8]">/ {site.iata}</span>
                    </td>
                    <td className="px-3 py-1.5">
                      <Link
                        href={`/sites/${site.code}`}
                        className="font-medium text-white hover:text-[#00FFFF]"
                      >
                        {site.name}
                      </Link>
                      <div className="text-[10px] text-[#94A3B8]">{site.province}</div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#00D4FF]">
                      {fir}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[10px]">
                      <span
                        className={
                          centralOff ? "font-bold text-[#FCA5A5]" : "text-[#7EF9A3]"
                        }
                      >
                        {centralOff ? "CENTRAL OFF" : "CONNECTED"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#CBD5E1] tabular-nums">
                      <span className="font-bold text-white">{site.equipment.length}</span>{" "}
                      <span className="text-[10px] text-[#94A3B8]">
                        ({counts.NAV}/{counts.COM}/{counts.SURV})
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[#CBD5E1] tabular-nums">
                      {site.rawAvg}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono font-bold text-[#00FFFF] tabular-nums">
                      {site.adjAvg}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          STATUS_BADGE[cat] ?? STATUS_BADGE.off
                        }`}
                      >
                        {cat === "alarm" && (
                          <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                        )}
                        {cat}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
