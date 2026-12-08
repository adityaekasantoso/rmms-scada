"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type LType from "leaflet";
import { RotateCcw, Search, Tag, X } from "lucide-react";
import {
  AIRPORT_COORDS,
  ALARM_RECORDS,
  CONN_COLORS,
  EQ_COLORS,
  SiteRecord,
  getSiteStatusCategory,
} from "@/src/data/rmmsData";
import { FIR_BOUNDARIES, type FirId } from "@/src/data/firBoundaries";
import { useAlarmState } from "@/src/hooks/useAlarmState";

const DEFAULT_CENTER: [number, number] = [-2.2, 118.0];
const DEFAULT_ZOOM = 5;
const INDONESIA_BOUNDS: [[number, number], [number, number]] = [
  [-12.0, 93.5],
  [7.5, 142.5],
];

type StatusFilter = "all" | "normal" | "warning" | "alarm" | "off";

function getSiteCoords(site: SiteRecord): [number, number] | undefined {
  if (
    typeof site.lat === "number" &&
    Number.isFinite(site.lat) &&
    typeof site.lng === "number" &&
    Number.isFinite(site.lng)
  ) {
    return [site.lat, site.lng];
  }
  return AIRPORT_COORDS[site.code];
}

function normalizeName(v: string) {
  return v.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function VtScadaMapSite({
  sites,
  onSelectSite,
}: {
  sites: SiteRecord[];
  onSelectSite?: (code: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const firLayerRef = useRef<LType.LayerGroup | null>(null);
  const markersLayerRef = useRef<LType.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectSite);
  const { ackedIds } = useAlarmState();

  const [mapReady, setMapReady] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showLabels, setShowLabels] = useState(true);
  const [visibleFirs, setVisibleFirs] = useState<Record<FirId, boolean>>({
    jakarta: true,
    makassar: true,
  });

  useEffect(() => {
    onSelectRef.current = onSelectSite;
  }, [onSelectSite]);

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sites.filter((site) => {
      const firId: FirId = site.icao.startsWith("WA") ? "makassar" : "jakarta";
      if (!visibleFirs[firId]) return false;
      if (statusFilter !== "all" && getSiteStatusCategory(site) !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        site.icao.toLowerCase().includes(q) ||
        site.iata.toLowerCase().includes(q) ||
        site.name.toLowerCase().includes(q) ||
        site.province.toLowerCase().includes(q)
      );
    });
  }, [sites, visibleFirs, statusFilter, searchQuery]);

  const statusCounts = useMemo(() => {
    const counts = { all: sites.length, normal: 0, warning: 0, alarm: 0, off: 0 };
    for (const s of sites) {
      counts[getSiteStatusCategory(s)] += 1;
    }
    return counts;
  }, [sites]);

  const blinkingSiteCodes = useMemo(() => {
    const unackedAreas = new Set(
      ALARM_RECORDS.filter(
        (r) => r.tab === "current" && r.status === "Alarm" && !ackedIds.has(r.id),
      ).map((r) => normalizeName(r.area.replace(/_(?:NAV|COM|SURV)$/i, ""))),
    );
    return sites
      .filter(
        (s) =>
          s.eqState === "alarm" &&
          (unackedAreas.has(normalizeName(s.name)) ||
            unackedAreas.has(normalizeName(s.code)) ||
            unackedAreas.has(normalizeName(s.icao))),
      )
      .map((s) => s.code);
  }, [sites, ackedIds]);

  useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      leafletRef.current = L;
      const map = L.map(containerRef.current, {
        center: DEFAULT_CENTER,
        zoom: DEFAULT_ZOOM,
        minZoom: 5,
        maxZoom: 19,
        maxBounds: INDONESIA_BOUNDS,
        maxBoundsViscosity: 1.0,
        zoomControl: false,
        attributionControl: true,
      });
      map.attributionControl.setPrefix(false);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: "topright" }).addTo(map);

      firLayerRef.current = L.layerGroup().addTo(map);
      markersLayerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;

      observer = new ResizeObserver(() => {
        map.invalidateSize({ animate: false });
      });
      observer.observe(containerRef.current);

      setMapReady(true);
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Render Jakarta & Makassar FIR boundary layers (filtered by visibleFirs)
  useEffect(() => {
    const L = leafletRef.current;
    const layer = firLayerRef.current;
    if (!mapReady || !L || !layer) return;
    layer.clearLayers();

    FIR_BOUNDARIES.forEach((fir) => {
      if (!visibleFirs[fir.id]) return;
      L.polygon(fir.coordinates, {
        color: fir.color,
        weight: 2,
        opacity: 0.85,
        dashArray: "6 4",
        fillColor: fir.fillColor,
        fillOpacity: 0.08,
        interactive: false,
      }).addTo(layer);
    });
  }, [mapReady, visibleFirs]);

  // Render RMMS2-Deskto dual-ring airport markers
  useEffect(() => {
    const L = leafletRef.current;
    const layer = markersLayerRef.current;
    if (!mapReady || !L || !layer) return;
    layer.clearLayers();

    filteredSites.forEach((site) => {
      const coords = getSiteCoords(site);
      if (!coords) return;

      const isSelected = selectedCode === site.code;
      const ringColor = CONN_COLORS[site.connState];
      const dotColor = EQ_COLORS[site.eqState];
      const scale = isSelected ? "transform:scale(1.3);" : "";
      const shouldBlink =
        site.eqState === "alarm" && blinkingSiteCodes.includes(site.code);
      const cat = getSiteStatusCategory(site);

      const html = `
        <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;${scale}transition:transform 120ms ease-out;">
          <span style="position:relative;box-sizing:border-box;width:22px;height:22px;border-radius:9999px;border:3.5px solid ${ringColor};">
            <span class="${shouldBlink ? "vt-alarm-blink" : ""}" style="position:absolute;inset:0;border-radius:9999px;background:${dotColor};"></span>
          </span>
          ${
            showLabels || isSelected
              ? `<span style="position:absolute;bottom:23px;left:50%;transform:translateX(-50%);font-family:var(--font-mono),monospace;font-size:10px;font-weight:700;color:#FFFFFF;background:#00B8FF;padding:1px 5px;border-radius:9999px;white-space:nowrap;pointer-events:none;border:1px solid #00FFFF;box-shadow:0 2px 5px rgba(0,18,55,0.45);">${site.icao}</span>`
              : ""
          }
        </div>
      `;

      const icon = L.divIcon({
        className: "rmms-leaflet-pin",
        html,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker(coords, {
        icon,
        title: `${site.icao}/${site.iata} ${site.name}${shouldBlink ? " - unacknowledged alarm" : ""}`,
        zIndexOffset: isSelected ? 500 : 0,
      });

      const popupHtml = `
        <div style="min-width:195px;font-size:11px;line-height:1.4;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <strong style="color:#00FFFF;font-family:monospace;font-size:12px;">${site.icao} / ${site.iata}</strong>
            <span style="padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;background:${dotColor}33;color:${dotColor};border:1px solid ${dotColor};">
              ${cat.toUpperCase()}
            </span>
          </div>
          <div style="color:#E2E8F0;font-weight:600;margin-bottom:2px;">${site.name}</div>
          <div style="color:#94A3B8;font-size:10px;margin-bottom:6px;">
            FIR: ${site.icao.startsWith("WA") ? "WAAF" : "WIIF"} · Link: ${site.connectionStatus === "CONNECTED" ? "CONNECTED" : "CENTRAL OFF"}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #0D4A80;padding-top:6px;">
            <span style="color:#94A3B8;font-size:10px;">Adj Avg: <strong style="color:#fff;">${site.adjAvg}</strong></span>
            <a href="/sites/${site.code}" style="color:#00FFFF;font-weight:700;text-decoration:none;font-size:10px;">
              Open Site →
            </a>
          </div>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.on("click", () => {
        setSelectedCode(site.code);
        onSelectRef.current?.(site.code);
      });

      marker.addTo(layer);
    });
  }, [mapReady, filteredSites, selectedCode, blinkingSiteCodes, showLabels]);

  const handleResetView = () => {
    setSelectedCode(null);
    setStatusFilter("all");
    setSearchQuery("");
    setShowLabels(true);
    setVisibleFirs({ jakarta: true, makassar: true });
    if (mapRef.current) {
      mapRef.current.closePopup();
      mapRef.current.invalidateSize({ animate: false });
      mapRef.current.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: true });
    }
  };

  return (
    <div className="vt-map-frame vt-hud-panel flex h-full w-full flex-col overflow-hidden">
      {/* Top Glassmorphic Map Control Bar (outside map canvas so nothing is covered) */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-[#00FFFF]/20 bg-[#03112e]/85 px-2.5 py-1.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Search ICAO / Name */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#00D4FF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ICAO / Site..."
              aria-label="Filter sites by ICAO or name"
              className="h-6 w-28 rounded border border-[#00D4FF]/35 bg-[#020B1F]/80 pl-6 pr-5 font-mono text-[10px] text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear site search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: "all", label: "All", dot: "#00D4FF" },
                { id: "normal", label: "Normal", dot: "#22C55E" },
                { id: "warning", label: "Warn", dot: "#F97316" },
                { id: "alarm", label: "Alarm", dot: "#EF4444" },
                { id: "off", label: "Off", dot: "#94A3B8" },
              ] as const
            ).map((f) => {
              const active = statusFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`flex h-6 items-center gap-1 rounded border px-1.5 text-[10px] font-semibold transition-colors ${
                    active
                      ? "border-[#00FFFF] bg-[#0080FF]/35 text-white shadow-[0_0_8px_rgba(0,212,255,0.28)]"
                      : "border-[#0D4A80]/70 bg-[#020B1F]/70 text-[#CBD5E1] hover:border-[#00D4FF]"
                  }`}
                >
                  {f.id !== "all" && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: f.dot }}
                    />
                  )}
                  <span>{f.label}</span>
                  <span className="font-mono text-[9px] text-[#94A3B8] tabular-nums">
                    {statusCounts[f.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Group: FIR Toggles + Labels + Reset */}
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { id: "jakarta", label: "WIIF" },
              { id: "makassar", label: "WAAF" },
            ] as const
          ).map((fir) => {
            const active = visibleFirs[fir.id];
            return (
              <button
                key={fir.id}
                type="button"
                onClick={() =>
                  setVisibleFirs((prev) => ({ ...prev, [fir.id]: !prev[fir.id] }))
                }
                className={`h-6 rounded border px-1.5 font-mono text-[10px] font-bold ${
                  active
                    ? "border-[#00FFFF] bg-[#005E78]/80 text-white"
                    : "border-[#0D4A80]/70 bg-[#020B1F]/70 text-[#64748B] hover:text-[#CBD5E1]"
                }`}
              >
                {fir.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            title="Toggle ICAO Labels"
            className={`flex h-6 items-center gap-1 rounded border px-1.5 text-[10px] font-semibold ${
              showLabels
                ? "border-[#00FFFF] bg-[#005E78]/80 text-white"
                : "border-[#0D4A80]/70 bg-[#020B1F]/70 text-[#94A3B8] hover:text-white"
            }`}
          >
            <Tag className="h-3 w-3" />
            Labels
          </button>

          <button
            type="button"
            onClick={handleResetView}
            title="Reset Filters & View"
            className="flex h-6 items-center gap-1 rounded border border-[#0D4A80]/70 bg-[#020B1F]/70 px-1.5 text-[10px] font-semibold text-[#CBD5E1] hover:border-[#00FFFF] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Unobstructed Map Canvas */}
      <div className="relative min-h-0 flex-1">
        <div
          ref={containerRef}
          className="h-full w-full"
          aria-label="Indonesia DGCA Airport Telemetry Map"
        />

        {/* Empty Filter State */}
        {filteredSites.length === 0 && (
          <div className="pointer-events-none absolute inset-x-0 top-4 z-[450] flex justify-center">
            <div className="pointer-events-auto flex items-center gap-3 rounded border border-[#00D4FF]/60 bg-[#021436]/95 px-3 py-1.5 text-xs text-white shadow-md backdrop-blur-md">
              <span>No sites match the active filter.</span>
              <button
                type="button"
                onClick={handleResetView}
                className="rounded bg-[#005E78] px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-[#0080FF]"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Compact Bottom Legend Strip (outside map canvas) */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#00FFFF]/20 bg-[#03112e]/85 px-2.5 py-1 text-[10px] text-[#CBD5E1] backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" /> Normal
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" /> Warning
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> Alarm
          </span>
          <span className="flex items-center gap-1">
            <span className="vt-alarm-blink h-2 w-2 rounded-full bg-[#EF4444] ring-1 ring-white" /> Unacked
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full border border-white/40 bg-[#64748B]" /> Comm Err
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#A855F7]" /> Disabled
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#00FFFF] tabular-nums">
          SHOWING {filteredSites.length}/{sites.length} NODES
        </span>
      </div>
    </div>
  );
}
