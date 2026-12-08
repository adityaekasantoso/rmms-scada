"use client";

import React, { use, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Radio, Wifi, WifiOff } from "lucide-react";
import {
  SITES_DATA,
  getEquipmentCategory,
  getSiteStatusCategory,
  type EquipmentRow,
} from "@/src/data/rmmsData";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

type EqTab = "ALL" | "NAV" | "COM" | "SURV";

const STATUS_BADGE: Record<string, string> = {
  NORMAL: "border-[#22C55E] bg-[#22C55E]/15 text-[#7EF9A3]",
  STANDBY: "border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]",
  WARNING: "border-[#F97316] bg-[#F97316]/15 text-[#FDBA74]",
  ALARM: "border-[#EF4444] bg-[#EF4444]/20 text-[#FCA5A5]",
  OFF: "border-[#64748B] bg-[#64748B]/20 text-[#CBD5E1]",
  UNCOUPLE: "border-[#A855F7] bg-[#A855F7]/20 text-[#D8B4FE]",
};

export default function SiteDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const decoded = decodeURIComponent(code).toUpperCase();

  const site = useMemo(
    () =>
      SITES_DATA.find(
        (s) => s.code.toUpperCase() === decoded || s.icao.toUpperCase() === decoded,
      ),
    [decoded],
  );

  const [tab, setTab] = useState<EqTab>("ALL");
  const [selectedEq, setSelectedEq] = useState<EquipmentRow | null>(null);

  if (!site) {
    return (
      <div className="vt-circuit-bg flex h-full flex-1 flex-col items-center justify-center p-6">
        <VtScadaHudCard title="Site Not Found" className="w-full max-w-md">
          <div className="py-4 text-center text-xs text-[#CBD5E1]">
            <p className="mb-4">Site code &ldquo;{decoded}&rdquo; is not registered in RMMS.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded border border-[#00D4FF] bg-[#005E78] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0080FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Overview
            </Link>
          </div>
        </VtScadaHudCard>
      </div>
    );
  }

  const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
  const siteCat = getSiteStatusCategory(site);

  const equipmentRows = site.equipment.map((eq) => ({
    ...eq,
    effectiveStatus: centralOff ? ("OFF" as const) : eq.status,
    category: getEquipmentCategory(eq.name),
  }));

  const filteredEquipment =
    tab === "ALL"
      ? equipmentRows
      : equipmentRows.filter((eq) => eq.category === tab);

  const activeSelection = selectedEq ?? filteredEquipment[0] ?? null;

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* Top Site Identity & Link Telemetry Strip */}
      <VtScadaHudCard
        title={`${site.icao} / ${site.iata} — ${site.name}`}
        rightSlot={
          <Link
            href="/"
            className="flex items-center gap-1 text-[11px] font-semibold text-[#00D4FF] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            MapSite Overview
          </Link>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3 py-1 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm border border-[#0D4A80] bg-[#001237] px-2 py-0.5 font-mono text-[11px] text-[#00D4FF]">
              FIR: {site.icao.startsWith("WA") ? "WAAF" : "WIIF"}
            </span>
            <span className="text-[#CBD5E1]">{site.province}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                centralOff
                  ? "border-[#EF4444] bg-[#EF4444]/15 text-[#FCA5A5]"
                  : "border-[#22C55E] bg-[#22C55E]/15 text-[#7EF9A3]"
              }`}
            >
              {centralOff ? <WifiOff className="h-3 w-3" /> : <Wifi className="h-3 w-3" />}
              {site.connectionStatus}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums">
            <span>
              Raw Avg: <strong className="text-white">{site.rawAvg}</strong>
            </span>
            <span>
              Adj Avg: <strong className="text-[#00FFFF]">{site.adjAvg}</strong>
            </span>
            <span className="uppercase text-[#FFE875]">State: {siteCat}</span>
          </div>
        </div>
      </VtScadaHudCard>

      {/* Main Split: Equipment Telemetry Grid (left) + Selected Unit Inspector (right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 lg:grid-cols-12">
        <VtScadaHudCard
          title="CNS Equipment Telemetry"
          className="lg:col-span-8"
          rightSlot={
            <div className="flex items-center gap-1">
              {(["ALL", "NAV", "COM", "SURV"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-sm border px-2 py-0.5 text-[10px] font-bold ${
                    tab === t
                      ? "border-[#00FFFF] bg-[#005E78] text-white"
                      : "border-[#0D4A80] bg-[#001237] text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <div className="vt-scroll h-full overflow-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-[#001237] text-[10px] uppercase tracking-wider text-[#00D4FF] border-b border-[#0D4A80]">
                <tr>
                  <th className="px-3 py-2">Unit</th>
                  <th className="px-3 py-2">Cat</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Availability</th>
                  <th className="px-3 py-2">Operational Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D4A80]/60">
                {filteredEquipment.map((eq) => {
                  const isSel = activeSelection?.name === eq.name;
                  return (
                    <tr
                      key={eq.name}
                      onClick={() => setSelectedEq(eq)}
                      className={`cursor-pointer transition-colors ${
                        isSel ? "bg-[#005E78]/45" : "hover:bg-[#0D4A80]/30"
                      }`}
                    >
                      <td className="px-3 py-2 font-mono font-bold text-white">{eq.name}</td>
                      <td className="px-3 py-2 font-mono text-[11px] text-[#00D4FF]">
                        {eq.category}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            STATUS_BADGE[eq.effectiveStatus] ?? STATUS_BADGE.OFF
                          }`}
                        >
                          {eq.effectiveStatus === "ALARM" && (
                            <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                          )}
                          {eq.effectiveStatus}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-mono text-white tabular-nums">
                        {eq.avail}
                      </td>
                      <td className="px-3 py-2 text-[11px] text-[#CBD5E1]">{eq.info}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </VtScadaHudCard>

        {/* Right: Equipment SCADA Inspector & Radio Link Panel */}
        <VtScadaHudCard title="Unit Telemetry & Radio Link" className="lg:col-span-4">
          {activeSelection ? (
            <div className="flex h-full flex-col justify-between gap-3 py-1 text-xs">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#0D4A80] pb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded border border-[#00D4FF]/60 bg-[#001237]">
                      <Radio className="h-4 w-4 text-[#00FFFF]" />
                    </div>
                    <div>
                      <div className="font-mono text-sm font-bold text-white">
                        {activeSelection.name}
                      </div>
                      <div className="text-[10px] text-[#94A3B8]">
                        {site.icao} · {getEquipmentCategory(activeSelection.name)}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold ${
                      STATUS_BADGE[centralOff ? "OFF" : activeSelection.status] ??
                      STATUS_BADGE.OFF
                    }`}
                  >
                    {centralOff ? "OFF" : activeSelection.status}
                  </span>
                </div>

                {/* Operational Parameters (honest N/A when live RF feed not wired) */}
                <div>
                  <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00D4FF]">
                    Radio Link Endpoints (AP / ST)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded border border-[#0D4A80] bg-[#001237] p-2">
                      <div className="text-[10px] text-[#94A3B8]">RSSI (dBm)</div>
                      <div className="font-mono text-sm font-bold text-[#64748B]">N/A</div>
                    </div>
                    <div className="rounded border border-[#0D4A80] bg-[#001237] p-2">
                      <div className="text-[10px] text-[#94A3B8]">SNR (dB)</div>
                      <div className="font-mono text-sm font-bold text-[#64748B]">N/A</div>
                    </div>
                    <div className="rounded border border-[#0D4A80] bg-[#001237] p-2">
                      <div className="text-[10px] text-[#94A3B8]">TX / RX Rate</div>
                      <div className="font-mono text-sm font-bold text-[#64748B]">N/A</div>
                    </div>
                    <div className="rounded border border-[#0D4A80] bg-[#001237] p-2">
                      <div className="text-[10px] text-[#94A3B8]">Availability</div>
                      <div className="font-mono text-sm font-bold text-[#7EF9A3] tabular-nums">
                        {activeSelection.avail}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded border border-[#0D4A80]/70 bg-[#001237]/80 p-2 text-[10px] text-[#94A3B8]">
                Note: Live RF endpoint parameters remain <code className="text-[#00D4FF]">N/A</code> until
                SNMP/Zabbix endpoint polling is connected in Phase 2.
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-[#94A3B8]">
              Select an equipment unit to inspect telemetry.
            </div>
          )}
        </VtScadaHudCard>
      </div>
    </div>
  );
}
