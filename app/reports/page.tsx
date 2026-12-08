"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Printer, Search, X } from "lucide-react";
import { SITES_DATA } from "@/src/data/rmmsData";
import {
  evaluateMos172Compliance,
  getMos172ConditionCode,
} from "@/src/lib/mos172Compliance";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

type ComplianceFilter = "ALL" | "Compliant" | "Below Standard" | "Offline";
type FirFilter = "ALL" | "WIIF" | "WAAF";

const STATUS_STYLE: Record<string, string> = {
  Compliant: "border-[#22C55E] bg-[#22C55E]/15 text-[#7EF9A3]",
  "Below Standard": "border-[#F97316] bg-[#F97316]/15 text-[#FDBA74]",
  Offline: "border-[#EF4444] bg-[#EF4444]/20 text-[#FCA5A5]",
};

export default function ReportsPage() {
  const [firFilter, setFirFilter] = useState<FirFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<ComplianceFilter>("ALL");
  const [query, setQuery] = useState("");

  const allRows = useMemo(() => {
    return SITES_DATA.flatMap((site) => {
      const fir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
      const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
      return site.equipment.map((eq) => {
        const isDown = centralOff || eq.status === "OFF";
        const isAlarm = eq.status === "ALARM";
        const isWarning = eq.status === "WARNING";
        const evalResult = evaluateMos172Compliance(
          eq.name,
          eq.avail,
          isDown,
          isAlarm,
          isWarning,
        );
        const cond = getMos172ConditionCode(eq.status, site.connectionStatus);
        return {
          site,
          fir,
          eq,
          evalResult,
          cond,
        };
      });
    });
  }, []);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRows.filter((row) => {
      if (firFilter !== "ALL" && row.fir !== firFilter) return false;
      if (statusFilter !== "ALL" && row.evalResult.complianceStatus !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.site.icao.toLowerCase().includes(q) ||
        row.site.name.toLowerCase().includes(q) ||
        row.eq.name.toLowerCase().includes(q)
      );
    });
  }, [allRows, firFilter, statusFilter, query]);

  const counts = useMemo(() => {
    const total = allRows.length;
    const compliant = allRows.filter((r) => r.evalResult.complianceStatus === "Compliant").length;
    const below = allRows.filter((r) => r.evalResult.complianceStatus === "Below Standard").length;
    const offline = allRows.filter((r) => r.evalResult.complianceStatus === "Offline").length;
    return { total, compliant, below, offline };
  }, [allRows]);

  const handleExportCsv = () => {
    const header = [
      "ICAO",
      "Site",
      "FIR",
      "Equipment",
      "Standard",
      "Condition",
      "Availability",
      "MTBF",
      "MTTR",
      "Compliance",
    ];
    const lines = filteredRows.map((r) =>
      [
        r.site.icao,
        `"${r.site.name}"`,
        r.fir,
        r.eq.name,
        r.evalResult.standard.key,
        r.cond.code,
        r.evalResult.availabilityLabel,
        r.evalResult.mtbfLabel,
        r.evalResult.mttrLabel,
        r.evalResult.complianceStatus,
      ].join(","),
    );
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rmms-mos172-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* KPI Summary Strip */}
      <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-4">
        <VtScadaHudCard title="Evaluated CNS Units">
          <div className="py-1 font-mono text-2xl font-bold text-white tabular-nums">
            {counts.total}
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="MOS 172 Compliant">
          <div className="py-1 font-mono text-2xl font-bold text-[#7EF9A3] tabular-nums">
            {counts.compliant}
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="Below Standard">
          <div className="py-1 font-mono text-2xl font-bold text-[#FFE875] tabular-nums">
            {counts.below}
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="Offline / Central Off">
          <div className="py-1 font-mono text-2xl font-bold text-[#FCA5A5] tabular-nums">
            {counts.offline}
          </div>
        </VtScadaHudCard>
      </div>

      {/* Compliance Table */}
      <VtScadaHudCard
        title={`PR-DJPU 08 / MOS 172-03 Availability & Reliability Report (${filteredRows.length})`}
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#00D4FF]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ICAO / Unit..."
                className="h-6 w-36 rounded-sm border border-[#0D4A80] bg-[#001237] pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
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

            {(["ALL", "Compliant", "Below Standard", "Offline"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`h-6 rounded-sm border px-2 text-[10px] font-semibold ${
                  statusFilter === s
                    ? "border-[#00FFFF] bg-[#0080FF]/35 text-[#00FFFF]"
                    : "border-[#0D4A80] bg-[#001237] text-[#CBD5E1]"
                }`}
              >
                {s}
              </button>
            ))}

            <button
              type="button"
              onClick={handleExportCsv}
              className="flex h-6 items-center gap-1 rounded-sm border border-[#00D4FF] bg-[#005E78] px-2 text-[10px] font-semibold text-white hover:bg-[#0080FF]"
            >
              <Download className="h-3 w-3" />
              CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex h-6 items-center gap-1 rounded-sm border border-[#0D4A80] bg-[#001237] px-2 text-[10px] font-semibold text-[#00FFFF] hover:border-[#00FFFF]"
            >
              <Printer className="h-3 w-3" />
              Print
            </button>
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase tracking-wider text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">ICAO</th>
                <th className="px-3 py-2">Site</th>
                <th className="px-3 py-2">Unit</th>
                <th className="px-3 py-2">MOS Std</th>
                <th className="px-3 py-2">Cond</th>
                <th className="px-3 py-2">Availability</th>
                <th className="px-3 py-2">MTBF</th>
                <th className="px-3 py-2">MTTR</th>
                <th className="px-3 py-2">Compliance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {filteredRows.map(({ site, eq, evalResult, cond }, idx) => (
                <tr key={`${site.code}-${eq.name}-${idx}`} className="hover:bg-[#0D4A80]/30">
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono font-bold">
                    <Link
                      href={`/sites/${site.code}`}
                      className="text-[#00FFFF] hover:underline"
                    >
                      {site.icao}
                    </Link>
                  </td>
                  <td className="px-3 py-1.5 text-[#CBD5E1]">{site.name}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono font-semibold text-white">
                    {eq.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[10px] text-[#94A3B8]">
                    {evalResult.standard.key} ({evalResult.standard.minAvailabilityLabel})
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono font-bold text-[#FFE875]">
                    {cond.code}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-white tabular-nums">
                    {evalResult.availabilityLabel}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[#CBD5E1] tabular-nums">
                    {evalResult.mtbfLabel}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[#CBD5E1] tabular-nums">
                    {evalResult.mttrLabel}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5">
                    <span
                      className={`inline-block rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        STATUS_STYLE[evalResult.complianceStatus] ?? STATUS_STYLE.Offline
                      }`}
                    >
                      {evalResult.complianceStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
