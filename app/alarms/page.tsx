"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BellRing,
  Check,
  CheckCheck,
  Clock,
  Info,
  Search,
  ShieldAlert,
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

  const summary = useMemo(() => {
    const alarmCount = filteredAlarms.filter((r) => r.status === "Alarm").length;
    const tripCount = filteredAlarms.filter((r) => r.status === "Trip").length;
    const infoCount = filteredAlarms.filter((r) => r.status === "Info").length;
    return { alarmCount, tripCount, infoCount };
  }, [filteredAlarms]);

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
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col text-white">
      {/* Glassmorphic Cyber-Tech Ribbon Toolbar */}
      <div className="flex shrink-0 flex-wrap items-stretch border-b border-[#00D4FF]/25 bg-[#041434]/80 px-3 py-1.5 text-[11px] text-[#E4E4E7] backdrop-blur-md">
        {/* Group 1: Database */}
        <div className="mr-3 flex flex-col justify-between border-r border-[#00D4FF]/20 pr-3">
          <div className="flex items-center gap-1.5">
            <select
              aria-label="Alarm Database View"
              value={dbView}
              onChange={(e) => {
                setDbView(e.target.value as DbView);
                setSelectedIds([]);
              }}
              className="h-6 rounded border border-[#00D4FF]/35 bg-[#020B1F]/80 px-2 text-[11px] font-medium text-white focus:border-[#00FFFF] focus:outline-none"
            >
              <option value="current">RMMS\Current Alarms</option>
              <option value="history">RMMS\Alarm History</option>
            </select>
          </div>
          <span className="mt-1 text-center text-[9px] uppercase tracking-wider text-[#94A3B8]">
            Database
          </span>
        </div>

        {/* Group 2: Alarm Actions */}
        <div className="mr-3 flex flex-col justify-between border-r border-[#00D4FF]/20 pr-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => {
                ackMany(selectedIds);
                setSelectedIds([]);
              }}
              className="flex h-6 items-center gap-1 rounded border border-[#00D4FF]/30 bg-[#020B1F]/70 px-2 text-[11px] text-white hover:border-[#00FFFF] disabled:opacity-40"
            >
              <Check className="h-3 w-3 text-[#7EF9A3]" />
              Ack Selected ({selectedIds.length})
            </button>
            <button
              type="button"
              disabled={unackedInView.length === 0}
              onClick={() => ackMany(unackedInView)}
              className="flex h-6 items-center gap-1 rounded border border-[#00D4FF]/30 bg-[#020B1F]/70 px-2 text-[11px] text-white hover:border-[#00FFFF] disabled:opacity-40"
            >
              <CheckCheck className="h-3 w-3 text-[#00D4FF]" />
              Ack Page ({unackedInView.length})
            </button>
          </div>
          <span className="mt-1 text-center text-[9px] uppercase tracking-wider text-[#94A3B8]">
            Alarm Actions
          </span>
        </div>

        {/* Group 3: History */}
        <div className="mr-3 flex flex-col justify-between border-r border-[#00D4FF]/20 pr-3">
          <div className="flex items-center justify-center">
            <select
              aria-label="History Range"
              value={historyWindow}
              onChange={(e) => setHistoryWindow(e.target.value as "24h" | "7d" | "30d")}
              className="h-6 rounded border border-[#00D4FF]/35 bg-[#020B1F]/80 px-2 text-[11px] font-medium text-white focus:border-[#00FFFF] focus:outline-none"
            >
              <option value="24h">24h</option>
              <option value="7d">7d</option>
              <option value="30d">30d</option>
            </select>
          </div>
          <span className="mt-1 text-center text-[9px] uppercase tracking-wider text-[#94A3B8]">
            History
          </span>
        </div>

        {/* Group 4: Filtering */}
        <div className="mr-3 flex flex-col justify-between border-r border-[#00D4FF]/20 pr-3">
          <div className="flex flex-wrap items-center gap-1">
            {(["all", "Alarm", "Trip", "Info"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`h-6 rounded border px-2 text-[10px] font-semibold transition ${
                  priority === p
                    ? "border-[#00FFFF] bg-[#0080FF]/35 text-white shadow-[0_0_8px_rgba(0,212,255,0.3)]"
                    : "border-[#0D4A80]/70 bg-[#020B1F]/60 text-[#CBD5E1] hover:border-[#00D4FF]"
                }`}
              >
                {p === "all" ? "All Priority" : p}
              </button>
            ))}
            <select
              aria-label="Category Filter"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryFilter)}
              className="h-6 rounded border border-[#00D4FF]/35 bg-[#020B1F]/80 px-1.5 text-[11px] text-white focus:border-[#00FFFF] focus:outline-none"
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
          <span className="mt-1 text-center text-[9px] uppercase tracking-wider text-[#94A3B8]">
            Filtering
          </span>
        </div>

        {/* Group 5: Sounds */}
        <div className="flex flex-col justify-between">
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={toggleMute}
              className="flex h-6 items-center gap-1 rounded border border-[#00D4FF]/30 bg-[#020B1F]/70 px-2 text-[11px] text-white hover:border-[#00FFFF]"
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
          <span className="mt-1 text-center text-[9px] uppercase tracking-wider text-[#94A3B8]">
            Sounds
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-2.5">
        {/* Top Priority Summary + Search Bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="vt-glass-card flex items-center gap-2 px-3 py-1.5">
              <ShieldAlert className="h-4 w-4 text-[#EF4444]" />
              <span className="text-[11px] text-[#94A3B8]">Critical Alarms:</span>
              <span className="font-mono text-sm font-bold text-[#FCA5A5] tabular-nums">
                {summary.alarmCount}
              </span>
            </div>
            <div className="vt-glass-card flex items-center gap-2 px-3 py-1.5">
              <AlertTriangle className="h-4 w-4 text-[#F97316]" />
              <span className="text-[11px] text-[#94A3B8]">Trips:</span>
              <span className="font-mono text-sm font-bold text-[#FDBA74] tabular-nums">
                {summary.tripCount}
              </span>
            </div>
            <div className="vt-glass-card flex items-center gap-2 px-3 py-1.5">
              <Info className="h-4 w-4 text-[#00D4FF]" />
              <span className="text-[11px] text-[#94A3B8]">Info Events:</span>
              <span className="font-mono text-sm font-bold text-[#00FFFF] tabular-nums">
                {summary.infoCount}
              </span>
            </div>
          </div>

          <div className="relative w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00D4FF]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, event, priority..."
              className="h-7 w-full rounded border border-[#00D4FF]/35 bg-[#020B1F]/70 pl-8 pr-7 text-xs text-white placeholder-[#64748B] backdrop-blur-md focus:border-[#00FFFF] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Glassmorphic Incident Cards Grid */}
        <div className="vt-scroll min-h-0 flex-1 overflow-auto pr-1">
          {filteredAlarms.length === 0 ? (
            <div className="vt-glass-card flex h-48 items-center justify-center text-xs text-[#94A3B8]">
              There are no records that match the current filter
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
              {filteredAlarms.map((rec) => {
                const isAcked = ackedIds.has(rec.id);
                const isSelected = selectedIds.includes(rec.id);
                const siteCode = resolveSiteCode(rec.area);
                const cat = getAlarmRecordCategory(rec);
                const isActiveAlarm = rec.status === "Alarm" && !isAcked;

                return (
                  <div
                    key={rec.id}
                    className={`vt-glass-card relative flex flex-col justify-between overflow-hidden p-3 ${
                      isActiveAlarm
                        ? "!border-[#EF4444]/65 shadow-[0_0_18px_rgba(239,68,68,0.16)]"
                        : isSelected
                          ? "!border-[#00FFFF]"
                          : ""
                    }`}
                  >
                    {/* Left severity edge bar */}
                    <div
                      className={`absolute inset-y-0 left-0 w-1 ${
                        rec.status === "Alarm"
                          ? "bg-[#EF4444]"
                          : rec.status === "Trip"
                            ? "bg-[#F97316]"
                            : "bg-[#00D4FF]"
                      }`}
                    />

                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-2 pl-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(rec.id)}
                          aria-label={`Select alarm ${rec.id}`}
                          className="h-3.5 w-3.5 accent-[#00D4FF]"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            {siteCode ? (
                              <Link
                                href={`/sites/${siteCode}`}
                                className="inline-flex items-center gap-0.5 font-mono text-xs font-bold text-[#00FFFF] hover:underline"
                              >
                                {rec.area}
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            ) : (
                              <span className="font-mono text-xs font-bold text-white">
                                {rec.area}
                              </span>
                            )}
                            <span className="rounded border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#00D4FF]">
                              {cat}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-[#94A3B8] tabular-nums">
                            <Clock className="h-2.5 w-2.5" />
                            {rec.ts}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          rec.status === "Alarm"
                            ? "border-[#EF4444]/70 bg-[#EF4444]/20 text-[#FCA5A5]"
                            : rec.status === "Trip"
                              ? "border-[#F97316]/70 bg-[#F97316]/20 text-[#FDBA74]"
                              : "border-[#00D4FF]/50 bg-[#00D4FF]/15 text-[#00FFFF]"
                        }`}
                      >
                        {isActiveAlarm && (
                          <span className="vt-alarm-blink h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                        )}
                        P{rec.prio} · {rec.status}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="my-2.5 pl-2 text-xs leading-relaxed text-[#E2E8F0]">
                      {rec.desc}
                    </p>

                    {/* Footer Action */}
                    <div className="flex items-center justify-between border-t border-[#00D4FF]/15 pt-2 pl-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#94A3B8]">
                        <BellRing className="h-3 w-3 text-[#00D4FF]" />
                        ISA-18.2
                      </span>

                      {isAcked ? (
                        <span className="inline-flex items-center gap-1 rounded border border-[#22C55E]/50 bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7EF9A3]">
                          <Check className="h-3 w-3" /> Acked (demo)
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleAck(rec.id)}
                          className="rounded border border-[#00D4FF]/50 bg-[#0080FF]/25 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white transition hover:border-[#00FFFF] hover:bg-[#0080FF]/45"
                        >
                          Acknowledge
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Glass Status Strip */}
      <div className="flex shrink-0 items-center justify-between border-t border-[#00D4FF]/20 bg-[#041434]/80 px-3 py-1 text-[11px] text-[#94A3B8] backdrop-blur-md">
        <span>
          {dbView === "current" ? "Active" : "History"}: {filteredAlarms.length} records.{" "}
          {dbView === "history"
            ? `History window: ${historyWindow}.`
            : `${unackedInView.length} unacknowledged alarms in current view.`}
        </span>
        <span className="font-mono text-[10px] text-[#00D4FF]">ISA-18.2 / RMMS</span>
      </div>
    </div>
  );
}
