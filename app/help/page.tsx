"use client";

import React from "react";
import Link from "next/link";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { MOS_172_STANDARDS } from "@/src/lib/mos172Compliance";

export default function HelpPage() {
  const standards = Object.values(MOS_172_STANDARDS);

  return (
    <div className="vt-circuit-bg vt-scroll flex h-full min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-2.5">
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        <VtScadaHudCard title="RMMS SCADA Console Navigation">
          <div className="space-y-2 py-1 text-xs text-[#CBD5E1]">
            <p>
              DGCA RMMS monitors 38 national CNS airport sites across <strong className="text-white">WIIF</strong> (Jakarta FIR) and <strong className="text-white">WAAF</strong> (Ujung Pandang FIR).
            </p>
            <ul className="space-y-1.5 pl-4 list-disc">
              <li>
                <Link href="/" className="font-semibold text-[#00D4FF] hover:underline">Overview &amp; MapSite</Link>: National readiness KPIs, FIR comparison, 4 CNS category donuts (NAV, ILS, COM, SURV), and interactive Indonesia Slippy Map with collapsible sidebars.
              </li>
              <li>
                <Link href="/alarms" className="font-semibold text-[#00D4FF] hover:underline">Alarm Page (ISA-18.2)</Link>: Unacknowledged &amp; historical alarms with grouped ribbon actions and audio mute toggle.
              </li>
              <li>
                <Link href="/network" className="font-semibold text-[#00D4FF] hover:underline">Network</Link>: Site router (<code className="text-white">Airnav-*</code>) and L2TP tunnel (<code className="text-white">l2tp-RMMSClient-*</code>) status.
              </li>
              <li>
                <Link href="/reports" className="font-semibold text-[#00D4FF] hover:underline">MOS 172 Reports</Link>: PR-DJPU 08 / MOS 172-03 availability &amp; MTBF evaluation with CSV export.
              </li>
            </ul>
          </div>
        </VtScadaHudCard>

        <VtScadaHudCard title="VTScada Map Pin & Status Legend">
          <div className="grid grid-cols-2 gap-2 py-1 text-xs">
            {[
              { color: "#22C55E", label: "Normal", desc: "Equipment and central link nominal" },
              { color: "#F97316", label: "Warning", desc: "Degraded / single-channel standby" },
              { color: "#EF4444", label: "Alarm", desc: "Primary fault or No-Go condition" },
              { color: "#64748B", label: "Comm Off", desc: "Central router link disconnected" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-2"
              >
                <div className="flex items-center gap-2 font-semibold text-white">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </div>
                <div className="mt-1 text-[11px] text-[#94A3B8]">{item.desc}</div>
              </div>
            ))}
          </div>
        </VtScadaHudCard>
      </div>

      <VtScadaHudCard title="PR-DJPU 08 Tahun 2025 (MOS 172-03) Performance Thresholds">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">Facility</th>
                <th className="px-3 py-2">Min Availability</th>
                <th className="px-3 py-2">Min MTBF</th>
                <th className="px-3 py-2">Continuity</th>
                <th className="px-3 py-2">Accuracy / Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {standards.map((s) => (
                <tr key={s.key}>
                  <td className="px-3 py-2 font-semibold text-white">{s.label}</td>
                  <td className="px-3 py-2 font-mono text-[#7EF9A3]">{s.minAvailabilityLabel}</td>
                  <td className="px-3 py-2 font-mono text-[#CBD5E1]">{s.minMtbfLabel}</td>
                  <td className="px-3 py-2 text-[#CBD5E1]">{s.continuityLabel}</td>
                  <td className="px-3 py-2 text-[#94A3B8]">{s.accuracyOrIntegrity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
