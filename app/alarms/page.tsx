"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCheck,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  ALARM_RECORDS,
  EQUIPMENT_CATEGORIES,
  SITES_DATA,
  getAlarmRecordCategory,
  type EquipmentCategory,
} from "@/src/data/rmmsData";
import { useAlarmState } from "@/src/hooks/useAlarmState";

type DbView = "current" | "history";
type CategoryFilter = "all" | EquipmentCategory | "NET";
type PriorityFilter = "all" | "Alarm" | "Trip" | "Info";

export default function AlarmsPage() {
  const { ackedIds, isMuted, toggleAck, ackMany, toggleMute } = useAlarmState();
  const [dbView, setDbView] = useState<DbView>("current");
  const [historyWindow, setHistoryWindow] = useState<"24h" | "7d" | "30d">("30d");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [priority, setPriority] = useState<PriorityFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const filteredAlarms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALARM_RECORDS.filter((rec) => {
      if (rec.tab !== dbView) return false;
      if (priority !== "all" && rec.status !== priority) return false;
      if (category !== "all" && getAlarmRecordCategory(rec) !== category) return false;
      if (!q) return true;
      return (
        rec.area.toLowerCase().includes(q) ||
        rec.desc.toLowerCase().includes(q) ||
        rec.status.toLowerCase().includes(q) ||
        rec.ts.toLowerCase().includes(q)
      );
    });
  }, [dbView, priority, category, query]);

  const unackedInView = useMemo(
    () => filteredAlarms.filter((r) => r.status === "Alarm" && !ackedIds.has(r.id)).map((r) => r.id),
    [filteredAlarms, ackedIds],
  );

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resolveSiteCode = (area: string) => {
    const clean = area.replace(/_(?:NAV|COM|SURV)$/i, "").toLowerCase();
    const found = SITES_DATA.find(
      (s) =>
        s.name.toLowerCase() === clean ||
        s.code.toLowerCase() === clean ||
        s.icao.toLowerCase() === clean,
    );
    return found?.code ?? null;
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* VTScada Grouped Ribbon Toolbar (#4C4C4C) */}
      <div className="flex shrink-0 flex-wrap items-stretch border-b border-[#262626] bg-[#4C4C4C] px-2 py-1 text-[11px] text-[#E4E4E7]">
        {/* Group 1: Database */}
        <div className="flex flex-col justify-between border-r border-[#666666] pr-3 mr-3">
          <div className="flex items-center gap-1.5">
            <select
              aria-label="Alarm Database View"
              value={dbView}
              onChange={(e) => {
                setDbView(e.target.value as DbView);
                setSelectedIds([]);
              }}
              className="h-6 rounded-sm border border-[#262626] bg-white px-2 text-[11px] font-medium text-[#0F172A] focus:outline-none"
            >
              <option value="current">RMMS\Current Alarms</option>
              <option value="history">RMMS\Alarm History</option>
            </select>
          </div>
          <span className="mt-1 text-center text-[10px] text-[#D4D4D8]">Database</span>
        </div>

        {/* Group 2: Alarm Actions */}
        <div className="flex flex-col justify-between border-r border-[#666666] pr-3 mr-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                ackMany(selectedIds);
                setSelectedIds([]);
              }}
              className="flex h-6 items-center gap-1 rounded-sm border border-[#666666] bg-[#3A3A3A] px-2 text-[11px] text-white hover:border-[#00D4FF] disabled:opacity-45"
            >
              <Check className="h-3 w-3 text-[#7EF9A3]" />
              Ack Selected ({selectedIds.length})
            </button>
            <button
              type="button"
              disabled={unackedInView.length === 0}
              onClick={() => ackMany(unackedInView)}
              className="flex h-6 items-center gap-1 rounded-sm border border-[#666666] bg-[#3A3A3A] px-2 text-[11px] text-white hover:border-[#00D4FF] disabled:opacity-45"
            >
              <CheckCheck className="h-3 w-3 text-[#00D4FF]" />
              Ack Page ({unackedInView.length})
            </button>
          </div>
          <span className="mt-1 text-center text-[10px] text-[#D4D4D8]">Alarm Actions</span>
        </div>

        {/* Group 3: History */}
        <div className="flex flex-col justify-between border-r border-[#666666] pr-3 mr-3">
          <div className="flex items-center justify-center">
            <select
              aria-label="History Range"
              value={historyWindow}
              onChange={(e) => setHistoryWindow(e.target.value as "24h" | "7d" | "30d")}
              className="h-6 rounded-sm border border-[#262626] bg-white px-2 text-[11px] font-medium text-[#0F172A] focus:outline-none"
            >
              <option value="24h">24h</option>
              <option value="7d">7d</option>
              <option value="30d">30d</option>
            </select>
          </div>
          <span className="mt-1 text-center text-[10px] text-[#D4D4D8]">History</span>
        </div>

        {/* Group 4: Filtering */}
        <div className="flex flex-col justify-between border-r border-[#666666] pr-3 mr-3">
          <div className="flex flex-wrap items-center gap-1">
            {(["all", "Alarm", "Trip", "Info"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`h-6 rounded-sm px-2 text-[10px] font-semibold border ${
                  priority === p
                    ? "border-[#00D4FF] bg-[#005E78] text-white"
                    : "border-[#666666] bg-[#3A3A3A] text-[#D4D4D8] hover:text-white"
                }`}
              >
                {p === "all" ? "All Priority" : p}
              </button>
            ))}
            <select
              aria-label="Category Filter"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryFilter)}
              className="h-6 rounded-sm border border-[#262626] bg-white px-1.5 text-[11px] text-[#0F172A] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="NET">NET</option>
            </select>
          </div>
          <span className="mt-1 text-center text-[10px] text-[#D4D4D8]">Filtering</span>
        </div>

        {/* Group 5: Sounds */}
        <div className="flex flex-col justify-between">
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={toggleMute}
              className="flex h-6 items-center gap-1 rounded-sm border border-[#666666] bg-[#3A3A3A] px-2 text-[11px] text-white hover:border-[#00D4FF]"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#EF4444]" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#7EF9A3]" />
                  <span>Audio On</span>
                </>
              )}
            </button>
          </div>
          <span className="mt-1 text-center text-[10px] text-[#D4D4D8]">Sounds</span>
        </div>
      </div>

      {/* Sub-Header + Search Row */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#CBD5E1] bg-white px-4 py-2">
        <h2 className="text-sm font-bold text-[#0F172A]">
          {dbView === "current" ? "Current Alarms" : "History"}
        </h2>
        <div className="relative w-64">
          <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="h-7 w-full rounded-sm border border-[#94A3B8] bg-white pl-7 pr-7 text-xs text-[#0F172A] placeholder-[#64748B] focus:border-[#005E78] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* VTScada Alarm Table */}
      <div className="min-h-0 flex-1 overflow-auto bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-[#E2E8F0] text-[11px] font-semibold text-[#334155] border-b border-[#CBD5E1]">
            <tr>
              <th className="w-8 px-2 py-1.5 text-center border-r border-[#CBD5E1]">Ack</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Time</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Area</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Name</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Description</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Value / State</th>
              <th className="px-3 py-1.5 border-r border-[#CBD5E1]">Priority</th>
              <th className="px-3 py-1.5">User</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filteredAlarms.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-16 text-center text-xs text-[#64748B]">
                  There are no records that match the current filter
                </td>
              </tr>
            ) : (
              filteredAlarms.map((rec) => {
                const isAcked = ackedIds.has(rec.id);
                const isSelected = selectedIds.includes(rec.id);
                const siteCode = resolveSiteCode(rec.area);
                const cat = getAlarmRecordCategory(rec);

                const rowTint =
                  rec.status === "Alarm" && !isAcked
                    ? "bg-[#FEF2F2]"
                    : rec.status === "Trip"
                      ? "bg-[#FFFBEB]"
                      : "bg-white";

                return (
                  <tr key={rec.id} className={`${rowTint} hover:bg-[#F1F5F9]`}>
                    <td className="px-2 py-1.5 text-center border-r border-[#E2E8F0]">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(rec.id)}
                        aria-label={`Select alarm ${rec.id}`}
                        className="h-3.5 w-3.5 accent-[#005E78]"
                      />
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#334155] tabular-nums border-r border-[#E2E8F0]">
                      {rec.ts}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-medium border-r border-[#E2E8F0]">
                      {siteCode ? (
                        <Link
                          href={`/sites/${siteCode}`}
                          className="text-[#0284C7] hover:underline"
                        >
                          {rec.area}
                        </Link>
                      ) : (
                        <span>{rec.area}</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] text-[#0F172A] border-r border-[#E2E8F0]">
                      {cat}
                    </td>
                    <td className="px-3 py-1.5 text-[#0F172A] border-r border-[#E2E8F0]">
                      {rec.desc}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 font-mono text-[11px] font-semibold border-r border-[#E2E8F0]">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-sm px-1.5 py-0.5 text-[10px] font-bold ${
                          rec.status === "Alarm"
                            ? "bg-[#FEE2E2] text-[#DC2626]"
                            : rec.status === "Trip"
                              ? "bg-[#FFEDD5] text-[#C2410C]"
                              : "bg-[#E2E8F0] text-[#475569]"
                        }`}
                      >
                        {rec.status === "Alarm" && !isAcked && (
                          <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                        )}
                        P{rec.prio} · {rec.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 text-[11px] font-semibold border-r border-[#E2E8F0]">
                      {rec.status}
                    </td>
                    <td className="whitespace-nowrap px-3 py-1.5 text-[11px]">
                      {isAcked ? (
                        <span className="text-[#15803D] font-medium">demo (Acked)</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleAck(rec.id)}
                          className="rounded border border-[#CBD5E1] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0F172A] hover:border-[#005E78] hover:text-[#005E78]"
                        >
                          Ack
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Record Status Strip */}
      <div className="flex shrink-0 items-center justify-between border-t border-[#CBD5E1] bg-[#F1F5F9] px-3 py-1 text-[11px] text-[#475569]">
        <span>
          {dbView === "current" ? "Active" : "History"}: {filteredAlarms.length} records.{" "}
          {dbView === "history"
            ? `History has been limited to the last ${historyWindow}.`
            : `${unackedInView.length} unacknowledged alarms in current view.`}
        </span>
        <span className="font-mono text-[10px]">ISA-18.2 / RMMS</span>
      </div>
    </div>
  );
}
