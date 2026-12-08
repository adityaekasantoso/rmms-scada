"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Network, Search, Wifi, WifiOff, X } from "lucide-react";
import { SITES_DATA } from "@/src/data/rmmsData";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";

type LinkFilter = "ALL" | "UP" | "DOWN";

export default function NetworkPage() {
  const [query, setQuery] = useState("");
  const [linkFilter, setLinkFilter] = useState<LinkFilter>("ALL");

  const tunnels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITES_DATA.map((site) => {
      const fir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
      const isUp = site.connectionStatus === "CONNECTED" && !site.silentDisconnect;
      const tunnelName = `l2tp-RMMSClient-${site.icao}`;
      const routerName = `Airnav-${site.code}`;
      return {
        site,
        fir,
        isUp,
        tunnelName,
        routerName,
      };
    }).filter((row) => {
      if (linkFilter === "UP" && !row.isUp) return false;
      if (linkFilter === "DOWN" && row.isUp) return false;
      if (!q) return true;
      return (
        row.site.icao.toLowerCase().includes(q) ||
        row.site.name.toLowerCase().includes(q) ||
        row.tunnelName.toLowerCase().includes(q) ||
        row.routerName.toLowerCase().includes(q)
      );
    });
  }, [query, linkFilter]);

  const summary = useMemo(() => {
    const total = SITES_DATA.length;
    const up = SITES_DATA.filter(
      (s) => s.connectionStatus === "CONNECTED" && !s.silentDisconnect,
    ).length;
    const down = total - up;
    return { total, up, down, pct: Math.round((up / Math.max(total, 1)) * 100) };
  }, []);

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* Top Network Summary Strip */}
      <div className="grid shrink-0 grid-cols-1 gap-2.5 sm:grid-cols-4">
        <VtScadaHudCard title="Total Router Tunnels">
          <div className="flex items-center justify-between py-1">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {summary.total}
            </span>
            <Network className="h-5 w-5 text-[#00D4FF]" />
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="L2TP Links Connected">
          <div className="flex items-center justify-between py-1">
            <span className="font-mono text-2xl font-bold text-[#7EF9A3] tabular-nums">
              {summary.up}
            </span>
            <Wifi className="h-5 w-5 text-[#22C55E]" />
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="Central Link Off / Silent">
          <div className="flex items-center justify-between py-1">
            <span className="font-mono text-2xl font-bold text-[#FCA5A5] tabular-nums">
              {summary.down}
            </span>
            <WifiOff className="h-5 w-5 text-[#EF4444]" />
          </div>
        </VtScadaHudCard>
        <VtScadaHudCard title="Network Link Readiness">
          <div className="flex items-center justify-between py-1">
            <span className="font-mono text-2xl font-bold text-[#00FFFF] tabular-nums">
              {summary.pct}%
            </span>
            <span className="font-mono text-[10px] text-[#94A3B8]">
              Live Traffic: N/A
            </span>
          </div>
        </VtScadaHudCard>
      </div>

      {/* Tunnel Health Table */}
      <VtScadaHudCard
        title="Site Router & L2TP Tunnel Telemetry"
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#00D4FF]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter router / ICAO..."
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

            {(["ALL", "UP", "DOWN"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setLinkFilter(f)}
                className={`h-6 rounded-sm border px-2 font-mono text-[10px] font-bold ${
                  linkFilter === f
                    ? "border-[#00FFFF] bg-[#005E78] text-white"
                    : "border-[#0D4A80] bg-[#001237] text-[#94A3B8] hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase tracking-wider text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">ICAO</th>
                <th className="px-3 py-2">Site</th>
                <th className="px-3 py-2">FIR</th>
                <th className="px-3 py-2">Router Host</th>
                <th className="px-3 py-2">Tunnel Interface</th>
                <th className="px-3 py-2">Link State</th>
                <th className="px-3 py-2">TX / RX Traffic</th>
                <th className="px-3 py-2">Poll / Issue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {tunnels.map(({ site, fir, isUp, tunnelName, routerName }) => (
                <tr key={site.code} className="hover:bg-[#0D4A80]/30">
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono font-bold">
                    <Link
                      href={`/sites/${site.code}`}
                      className="text-[#00FFFF] hover:underline"
                    >
                      {site.icao}
                    </Link>
                  </td>
                  <td className="px-3 py-1.5 text-white">{site.name}</td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#00D4FF]">
                    {fir}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
                    {routerName}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#94A3B8]">
                    {tunnelName}
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isUp
                          ? "border-[#22C55E] bg-[#22C55E]/15 text-[#7EF9A3]"
                          : "border-[#EF4444] bg-[#EF4444]/20 text-[#FCA5A5]"
                      }`}
                    >
                      {!isUp && (
                        <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                      )}
                      {isUp ? "UP" : "DOWN"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#64748B]">
                    N/A
                  </td>
                  <td className="px-3 py-1.5 text-[11px] text-[#CBD5E1]">
                    {site.issue || (isUp ? "Tunnel nominal" : "Connection to central off")}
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
