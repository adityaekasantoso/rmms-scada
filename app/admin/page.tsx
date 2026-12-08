"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Shield, X } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { useMasterDataStore } from "@/src/hooks/useMasterDataStore";

export default function AdminPage() {
  const { sites, equipment, users, roles, auditLogs } = useMasterDataStore();
  const [query, setQuery] = useState("");

  const filteredLogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return auditLogs;
    return auditLogs.filter(
      (log) =>
        log.actor.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q) ||
        log.target.toLowerCase().includes(q),
    );
  }, [auditLogs, query]);

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* Summary & Quick Master Data Links */}
      <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Link href="/master-data/sites" className="block">
          <VtScadaHudCard title="Master Sites">
            <div className="flex items-center justify-between py-1">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {sites.length}
              </span>
              <span className="text-[11px] font-semibold text-[#00D4FF]">Manage →</span>
            </div>
          </VtScadaHudCard>
        </Link>
        <Link href="/master-data/equipment" className="block">
          <VtScadaHudCard title="Master Equipment">
            <div className="flex items-center justify-between py-1">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {equipment.length}
              </span>
              <span className="text-[11px] font-semibold text-[#00D4FF]">Manage →</span>
            </div>
          </VtScadaHudCard>
        </Link>
        <Link href="/master-data/users" className="block">
          <VtScadaHudCard title="Operator Users">
            <div className="flex items-center justify-between py-1">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {users.length}
              </span>
              <span className="text-[11px] font-semibold text-[#00D4FF]">Manage →</span>
            </div>
          </VtScadaHudCard>
        </Link>
        <Link href="/master-data/roles" className="block">
          <VtScadaHudCard title="RBAC Roles">
            <div className="flex items-center justify-between py-1">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {roles.length}
              </span>
              <span className="text-[11px] font-semibold text-[#00D4FF]">Manage →</span>
            </div>
          </VtScadaHudCard>
        </Link>
      </div>

      {/* Audit Log Table */}
      <VtScadaHudCard
        title={`System Audit Log (${filteredLogs.length})`}
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter actor / action..."
                className="h-6 w-44 rounded-[3px] border border-[#0D4A80] bg-[#001237] pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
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
            <Shield className="h-4 w-4 text-[#00D4FF]" />
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto pr-1">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-3">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="vt-glass-card flex flex-col justify-between gap-1.5 p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#00FFFF]">
                    OP::{log.actor}
                  </span>
                  <span className="rounded border border-[#22C55E]/50 bg-[#22C55E]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#7EF9A3]">
                    {log.action}
                  </span>
                </div>
                <div className="text-xs font-medium text-white">{log.target}</div>
                <div className="border-t border-[#00D4FF]/15 pt-1 font-mono text-[10px] text-[#94A3B8] tabular-nums">
                  {log.ts}
                </div>
              </div>
            ))}
          </div>
        </div>
      </VtScadaHudCard>
    </div>
  );
}
