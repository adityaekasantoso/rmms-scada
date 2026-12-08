"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  Network,
  Router,
  Search,
  Signal,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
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
      {/* Top Glassmorphic Network Summary Strip */}
      <div className="grid shrink-0 grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Total Router Tunnels
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-white tabular-nums">
              {summary.total}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00FFFF]">
            <Network className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              L2TP Links Connected
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-[#7EF9A3] tabular-nums">
              {summary.up}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/15 text-[#7EF9A3]">
            <Wifi className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex items-center justify-between px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Central Link Off / Silent
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-[#FCA5A5] tabular-nums">
              {summary.down}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/15 text-[#FCA5A5]">
            <WifiOff className="h-5 w-5" />
          </div>
        </div>

        <div className="vt-glass-card flex flex-col justify-center px-3.5 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Network Readiness
            </span>
            <span className="font-mono text-lg font-bold text-[#00FFFF] tabular-nums">
              {summary.pct}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#020B1F]/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0080FF] via-[#00D4FF] to-[#7EF9A3]"
              style={{ width: `${summary.pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tunnel Node Topology Grid */}
      <VtScadaHudCard
        title={`Site Router & L2TP Tunnel Topology (${tunnels.length} Nodes)`}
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

            {(["ALL", "UP", "DOWN"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setLinkFilter(f)}
                className={`h-6 rounded border px-2 font-mono text-[10px] font-bold transition ${
                  linkFilter === f
                    ? "border-[#00FFFF] bg-[#0080FF]/35 text-white shadow-[0_0_10px_rgba(0,212,255,0.3)]"
                    : "border-[#0D4A80]/70 bg-[#020B1F]/60 text-[#94A3B8] hover:border-[#00D4FF]/60 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto pr-1">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
            {tunnels.map(({ site, fir, isUp, tunnelName, routerName }) => (
              <div
                key={site.code}
                className="vt-glass-card flex flex-col justify-between p-3"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                        isUp
                          ? "border-[#22C55E]/50 bg-[#22C55E]/10 text-[#7EF9A3]"
                          : "border-[#EF4444]/60 bg-[#EF4444]/15 text-[#FCA5A5]"
                      }`}
                    >
                      <Router className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/sites/${site.code}`}
                          className="font-mono text-xs font-bold text-[#00FFFF] hover:underline"
                        >
                          {site.icao}
                        </Link>
                        <span className="rounded border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#00D4FF]">
                          {fir}
                        </span>
                      </div>
                      <div className="truncate text-xs font-semibold text-white">
                        {site.name}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isUp
                        ? "border-[#22C55E]/70 bg-[#22C55E]/15 text-[#7EF9A3]"
                        : "border-[#EF4444]/80 bg-[#EF4444]/20 text-[#FCA5A5]"
                    }`}
                  >
                    {!isUp && (
                      <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                    )}
                    {isUp ? "TUNNEL UP" : "LINK DOWN"}
                  </span>
                </div>

                {/* Visual Hub-to-Router Tunnel Beam */}
                <div className="my-2.5 rounded border border-[#00D4FF]/20 bg-[#020B1F]/65 px-2.5 py-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                      <Cpu className="h-3 w-3 text-[#00D4FF]" />
                      CENTRAL
                    </span>
                    <div className="relative flex-1 flex items-center">
                      <div
                        className={`h-[2px] w-full ${
                          isUp
                            ? "bg-gradient-to-r from-[#00D4FF] via-[#7EF9A3] to-[#00D4FF]"
                            : "border-t border-dashed border-[#EF4444]/70 bg-transparent"
                        }`}
                      />
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 h-2 w-2 rounded-full ${
                          isUp
                            ? "bg-[#7EF9A3] shadow-[0_0_8px_#7EF9A3]"
                            : "vt-alarm-blink bg-[#EF4444]"
                        }`}
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 text-white">
                      {routerName}
                      <Signal
                        className={`h-3 w-3 ${isUp ? "text-[#7EF9A3]" : "text-[#EF4444]"}`}
                      />
                    </span>
                  </div>
                  <div className="mt-1.5 truncate font-mono text-[10px] text-[#00D4FF]/85">
                    IF: {tunnelName}
                  </div>
                </div>

                {/* Diagnostic Footer */}
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="truncate text-[#CBD5E1]">
                    {site.issue || (isUp ? "L2TP tunnel nominal" : "Connection to central off")}
                  </span>
                  <Link
                    href={`/sites/${site.code}`}
                    className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[#00FFFF] hover:underline"
                  >
                    NODE <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
