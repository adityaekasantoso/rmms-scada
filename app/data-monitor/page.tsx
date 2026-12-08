"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Cpu } from "lucide-react";
import { SITES_DATA, getEquipmentCategory } from "@/src/data/rmmsData";
import { PDF_SITE_BRANDS, type MatrixColKey } from "@/src/data/dataMonitorBrands";
import { resolveExcelParameterGroups } from "@/src/data/equipmentParameterSpecs";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

function mapToMatrixCol(eqName: string): MatrixColKey {
  const u = eqName.toUpperCase();
  if (/^(?:ILS|GP|LLZ)/.test(u)) return "ILS";
  if (/^DME/.test(u)) return "DME";
  if (/^DVOR/.test(u)) return "DVOR";
  if (/^(?:RADAR|MSSR|PSR)/.test(u)) return "RADAR";
  if (/(?:VHF2|TX2|RX2)/.test(u)) return "VHF2";
  return "VHF1";
}

const TONE_BADGE: Record<string, string> = {
  normal: "border-[#22C55E]/60 bg-[#22C55E]/15 text-[#7EF9A3]",
  warning: "border-[#F97316]/60 bg-[#F97316]/15 text-[#FDBA74]",
  alarm: "border-[#EF4444]/60 bg-[#EF4444]/20 text-[#FCA5A5]",
  standby: "border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#7DD3FC]",
  off: "border-[#64748B]/60 bg-[#64748B]/20 text-[#94A3B8]",
  neutral: "border-[#0D4A80] bg-[#001237] text-[#E2E8F0]",
};

export default function DataMonitorPage() {
  const [siteCode, setSiteCode] = useState(SITES_DATA[0]?.code ?? "WIII");
  const site = useMemo(
    () => SITES_DATA.find((s) => s.code === siteCode) ?? SITES_DATA[0],
    [siteCode],
  );

  const [eqIndex, setEqIndex] = useState(0);
  const safeEq = site.equipment[eqIndex] ?? site.equipment[0];

  const { groups, colKey, vendorLabel } = useMemo(() => {
    if (!safeEq) return { groups: [], colKey: "DVOR" as MatrixColKey, vendorLabel: "SELEX" };
    const col = mapToMatrixCol(safeEq.name);
    const siteKey = site.name.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const brandMap = PDF_SITE_BRANDS[siteKey] ?? {};
    const vendor = brandMap[col]?.[0] ?? (col === "VHF1" || col === "VHF2" ? "PAE" : "SELEX");
    const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
    const effectiveStatus = centralOff ? "OFF" : safeEq.status;
    const resolved = resolveExcelParameterGroups({
      site,
      eq: safeEq,
      category: col,
      vendorLabel: vendor,
      telemetryLive: !centralOff,
      effectiveStatus,
      commsHealth: centralOff ? "Comms Failed" : "Normal",
    });
    return { groups: resolved, colKey: col, vendorLabel: vendor };
  }, [site, safeEq]);

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* Selector Bar */}
      <VtScadaHudCard
        title="Data Monitor — Equipment Parameter Matrix"
        rightSlot={
          <Link
            href={`/sites/${site.code}`}
            className="text-[11px] font-semibold text-[#00D4FF] hover:text-white"
          >
            Open {site.icao} Detail →
          </Link>
        }
      >
        <div className="flex flex-wrap items-center gap-3 py-1 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-[11px] text-[#94A3B8]">Airport Site:</span>
            <select
              value={site.code}
              onChange={(e) => {
                setSiteCode(e.target.value);
                setEqIndex(0);
              }}
              className="h-7 rounded-sm border border-[#0D4A80] bg-[#001237] px-2 font-mono text-xs text-white focus:border-[#00FFFF] focus:outline-none"
            >
              {SITES_DATA.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.icao} / {s.iata} — {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="text-[11px] text-[#94A3B8]">CNS Unit:</span>
            <select
              value={eqIndex}
              onChange={(e) => setEqIndex(Number(e.target.value))}
              className="h-7 rounded-sm border border-[#0D4A80] bg-[#001237] px-2 font-mono text-xs text-white focus:border-[#00FFFF] focus:outline-none"
            >
              {site.equipment.map((eq, idx) => (
                <option key={`${eq.name}-${idx}`} value={idx}>
                  {eq.name} ({getEquipmentCategory(eq.name)})
                </option>
              ))}
            </select>
          </label>

          <div className="ml-auto flex items-center gap-2 font-mono text-[11px]">
            <span className="rounded-sm border border-[#0D4A80] bg-[#001237] px-2 py-0.5 text-[#00D4FF]">
              Profile: {colKey}
            </span>
            <span className="rounded-sm border border-[#0D4A80] bg-[#001237] px-2 py-0.5 text-[#FFE875]">
              Brand: {vendorLabel}
            </span>
          </div>
        </div>
      </VtScadaHudCard>

      {/* Parameter Groups Grid */}
      <div className="vt-scroll grid min-h-0 flex-1 grid-cols-1 gap-2.5 overflow-y-auto md:grid-cols-2 xl:grid-cols-3">
        {groups.map((grp) => (
          <VtScadaHudCard
            key={grp.bab}
            title={grp.bab}
            rightSlot={<Cpu className="h-3.5 w-3.5 text-[#00D4FF]" />}
          >
            <div className="vt-scroll max-h-72 overflow-y-auto">
              <table className="w-full border-collapse text-left text-[11px]">
                <thead className="sticky top-0 bg-[#001237] text-[10px] text-[#94A3B8] border-b border-[#0D4A80]">
                  <tr>
                    <th className="py-1 pr-2">Parameter</th>
                    <th className="py-1 pr-2">Type</th>
                    <th className="py-1 text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0D4A80]/50">
                  {grp.params.map((p, idx) => (
                    <tr key={`${p.label}-${idx}`} className="hover:bg-[#0D4A80]/25">
                      <td className="py-1.5 pr-2 text-[#E2E8F0]">
                        {p.group ? (
                          <span className="mr-1 text-[10px] text-[#00D4FF]">[{p.group}]</span>
                        ) : null}
                        {p.label}
                      </td>
                      <td className="py-1.5 pr-2 font-mono text-[10px] text-[#94A3B8]">
                        {p.tipe}
                      </td>
                      <td className="py-1.5 text-right font-mono">
                        <span
                          className={`inline-block rounded-sm border px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                            TONE_BADGE[p.tone] ?? TONE_BADGE.neutral
                          }`}
                        >
                          {p.value}
                          {p.unit ? ` ${p.unit}` : ""}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </VtScadaHudCard>
        ))}
      </div>
    </div>
  );
}
