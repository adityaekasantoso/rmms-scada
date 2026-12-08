"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  ALARM_RECORDS,
  SITES_DATA,
  getSiteStatusCategory,
} from "@/src/data/rmmsData";
import { useAlarmState } from "@/src/hooks/useAlarmState";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import {
  CategoryDonutChart,
  FirComparisonChart,
  KpiTrioPanel,
  SiteRankingBars,
} from "@/src/components/hud/HudCharts";
import VtScadaMapSite from "@/src/components/map/VtScadaMapSite";

type DisplayCategory = "NAV" | "ILS" | "COM" | "SURV";

function getDisplayCategory(name: string): DisplayCategory {
  const upper = name.trim().toUpperCase();
  if (/^(?:ILS|GP|LLZ)(?:\d|$|[_\s-])/.test(upper)) return "ILS";
  if (/^(?:RX|TX|VHF|TRX)(?:\d|$|[_\s-])/.test(upper)) return "COM";
  if (/^(?:RADAR|MSSR|PSR)(?:\d|$|[_\s-])/.test(upper)) return "SURV";
  return "NAV";
}

export default function OverviewPage() {
  const { ackedIds } = useAlarmState();
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  const stats = useMemo(() => {
    const totalSites = SITES_DATA.length;
    const normalSites = SITES_DATA.filter((s) => getSiteStatusCategory(s) === "normal").length;
    const attentionSites = totalSites - normalSites;
    const wiifCount = SITES_DATA.filter((s) => !s.icao.startsWith("WA")).length;
    const waafCount = SITES_DATA.filter((s) => s.icao.startsWith("WA")).length;
    const unackedAlarms = ALARM_RECORDS.filter(
      (r) => r.tab === "current" && r.status === "Alarm" && !ackedIds.has(r.id),
    ).length;

    // FIR x Category normal percentage
    const firComparison = (["NAV", "ILS", "COM", "SURV"] as const).map((cat) => {
      const calcPct = (fir: "WIIF" | "WAAF") => {
        let total = 0;
        let normal = 0;
        for (const site of SITES_DATA) {
          const siteFir = site.icao.startsWith("WA") ? "WAAF" : "WIIF";
          if (siteFir !== fir) continue;
          for (const eq of site.equipment) {
            if (getDisplayCategory(eq.name) === cat) {
              total += 1;
              if (site.connectionStatus === "CONNECTED" && eq.status === "NORMAL") {
                normal += 1;
              }
            }
          }
        }
        return total > 0 ? Math.round((normal / total) * 100) : 0;
      };
      return {
        label: cat,
        wiif: calcPct("WIIF"),
        waaf: calcPct("WAAF"),
      };
    });

    // Top 5 sites by equipment count / availability
    const ranking = [...SITES_DATA]
      .sort((a, b) => b.equipment.length - a.equipment.length)
      .slice(0, 5)
      .map((s) => {
        const num = parseFloat(s.adjAvg.replace("%", "")) || 0;
        return {
          code: s.code,
          icao: s.icao,
          label: s.name,
          score: num,
          display: s.adjAvg,
          unitCount: s.equipment.length,
        };
      });

    // Donut slices per CNS category
    const buildDonut = (cat: DisplayCategory) => {
      let normal = 0;
      let warning = 0;
      let alarm = 0;
      let off = 0;
      for (const site of SITES_DATA) {
        const centralOff = site.connectionStatus === "CONNECTION TO CENTRAL OFF";
        for (const eq of site.equipment) {
          if (getDisplayCategory(eq.name) !== cat) continue;
          if (centralOff || eq.status === "OFF") off += 1;
          else if (eq.status === "ALARM") alarm += 1;
          else if (eq.status === "WARNING" || eq.status === "STANDBY") warning += 1;
          else normal += 1;
        }
      }
      return [
        { label: "Normal", value: normal, color: "#7EF9A3" },
        { label: "Warn/Stby", value: warning, color: "#FFE875" },
        { label: "Alarm", value: alarm, color: "#EF4444" },
        { label: "Off", value: off, color: "#00D4FF" },
      ];
    };

    return {
      totalSites,
      normalSites,
      attentionSites,
      wiifCount,
      waafCount,
      unackedAlarms,
      firComparison,
      ranking,
      navDonut: buildDonut("NAV"),
      ilsDonut: buildDonut("ILS"),
      comDonut: buildDonut("COM"),
      survDonut: buildDonut("SURV"),
    };
  }, [ackedIds]);

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 w-full max-w-full flex-1 flex-col gap-2.5 overflow-hidden p-3 lg:flex-row">
      {/* Collapsible Left Sidebar */}
      <div
        className={`relative flex min-h-0 min-w-0 shrink-0 flex-col transition-all duration-200 ${
          leftOpen
            ? "lg:w-[23%] lg:min-w-[245px] lg:max-w-[320px]"
            : "h-0 w-0 overflow-visible lg:h-auto"
        }`}
      >
        <button
          type="button"
          onClick={() => setLeftOpen((v) => !v)}
          aria-label={leftOpen ? "Collapse Left Panel" : "Expand Left Panel"}
          title={leftOpen ? "Collapse Left Panel" : "Expand Left Panel"}
          className={`hidden lg:inline-flex items-center justify-center h-14 w-6 absolute top-1/2 -translate-y-1/2 z-[500] bg-[#041B44]/95 border-y border-r border-[#00D4FF]/80 rounded-r-lg text-[#00FFFF] shadow-lg hover:bg-[#005E78] transition-all duration-200 ${
            leftOpen ? "left-[calc(100%-1px)]" : "left-0"
          }`}
        >
          {leftOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>

        <div
          aria-hidden={!leftOpen}
          className={`grid min-h-0 flex-1 grid-rows-3 gap-2.5 overflow-hidden transition-opacity duration-150 ${
            leftOpen ? "opacity-100" : "pointer-events-none w-0 opacity-0"
          }`}
        >
          <VtScadaHudCard title="National CNS Readiness">
            <KpiTrioPanel
              totalSites={stats.totalSites}
              normalSites={stats.normalSites}
              attentionSites={stats.attentionSites}
              wiifCount={stats.wiifCount}
              waafCount={stats.waafCount}
              unackedAlarms={stats.unackedAlarms}
            />
          </VtScadaHudCard>

          <VtScadaHudCard title="FIR Health Comparison (%)">
            <FirComparisonChart data={stats.firComparison} />
          </VtScadaHudCard>

          <VtScadaHudCard title="Major Hub Availability">
            <SiteRankingBars items={stats.ranking} />
          </VtScadaHudCard>
        </div>
      </div>

      {/* Center Column: Full-height VTScada MapSite */}
      <div className="min-h-[320px] min-w-0 flex-1 lg:min-h-0">
        <VtScadaMapSite sites={SITES_DATA} />
      </div>

      {/* Collapsible Right Sidebar */}
      <div
        className={`relative flex min-h-0 min-w-0 shrink-0 flex-col transition-all duration-200 ${
          rightOpen
            ? "lg:w-[23%] lg:min-w-[245px] lg:max-w-[320px]"
            : "h-0 w-0 overflow-visible lg:h-auto"
        }`}
      >
        <button
          type="button"
          onClick={() => setRightOpen((v) => !v)}
          aria-label={rightOpen ? "Collapse Right Panel" : "Expand Right Panel"}
          title={rightOpen ? "Collapse Right Panel" : "Expand Right Panel"}
          className={`hidden lg:inline-flex items-center justify-center h-14 w-6 absolute top-1/2 -translate-y-1/2 z-[500] bg-[#041B44]/95 border-y border-l border-[#00D4FF]/80 rounded-l-lg text-[#00FFFF] shadow-lg hover:bg-[#005E78] transition-all duration-200 ${
            rightOpen ? "right-[calc(100%-1px)]" : "right-0"
          }`}
        >
          {rightOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        <div
          aria-hidden={!rightOpen}
          className={`grid min-h-0 flex-1 grid-rows-4 gap-2 overflow-hidden transition-opacity duration-150 ${
            rightOpen ? "opacity-100" : "pointer-events-none w-0 opacity-0"
          }`}
        >
          <VtScadaHudCard title="NAV — DVOR & DME">
            <CategoryDonutChart slices={stats.navDonut} subtitle="NAVIGATION AIDS · DVOR / DME" />
          </VtScadaHudCard>

          <VtScadaHudCard title="ILS — GP & LLZ">
            <CategoryDonutChart slices={stats.ilsDonut} subtitle="LANDING SYSTEM · GP / LLZ" />
          </VtScadaHudCard>

          <VtScadaHudCard title="COM — VHF Communication">
            <CategoryDonutChart slices={stats.comDonut} subtitle="AIR-GROUND VOICE · RX / TX" />
          </VtScadaHudCard>

          <VtScadaHudCard title="SURV — Radar & Surveillance">
            <CategoryDonutChart slices={stats.survDonut} subtitle="AIRSPACE SURV · MSSR / PSR" />
          </VtScadaHudCard>
        </div>
      </div>
    </div>
  );
}
