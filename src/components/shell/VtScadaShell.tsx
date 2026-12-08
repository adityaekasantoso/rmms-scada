"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell,
  BellOff,
  HelpCircle,
  LayoutGrid,
  Menu,
  Pin,
  Search,
  Shield,
  UserRound,
  X,
} from "lucide-react";
import { ALARM_RECORDS, SITES_DATA } from "@/src/data/rmmsData";
import { useAlarmState } from "@/src/hooks/useAlarmState";
import { useMasterDataStore } from "@/src/hooks/useMasterDataStore";

function formatClock(date: Date) {
  return date.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    month: "short",
    day: "numeric",
  });
}

let cachedClock = "";
const subscribeClock = (cb: () => void) => {
  const id = setInterval(() => {
    cachedClock = formatClock(new Date());
    cb();
  }, 15_000);
  return () => clearInterval(id);
};
const getClockSnapshot = () => {
  if (!cachedClock) cachedClock = formatClock(new Date());
  return cachedClock;
};
const getServerClock = () => "--:-- --";

export function VtScadaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const clockText = useSyncExternalStore(subscribeClock, getClockSnapshot, getServerClock);
  const { ackedIds, isMuted, toggleMute } = useAlarmState();
  const { currentUser } = useMasterDataStore();
  const [navOpen, setNavOpen] = useState(false);
  const [siteQuery, setSiteQuery] = useState("");

  const recentSiteCode = pathname.startsWith("/sites/")
    ? pathname.replace("/sites/", "").split("/")[0]?.toUpperCase() || "WIII"
    : "WIII";

  const unackedCount = useMemo(() => {
    return ALARM_RECORDS.filter(
      (rec) => rec.tab === "current" && rec.status === "Alarm" && !ackedIds.has(rec.id),
    ).length;
  }, [ackedIds]);

  const pageTitle = useMemo(() => {
    if (pathname === "/") return "RMMS - Overview";
    if (pathname === "/sites") return "RMMS - Site Directory (38)";
    if (pathname.startsWith("/network")) return "RMMS - Network & Tunnel Links";
    if (pathname.startsWith("/data-monitor")) return "RMMS - Data Monitor Matrix";
    if (pathname.startsWith("/reports")) return "RMMS - MOS 172 Compliance Reports";
    if (pathname.startsWith("/alarms")) return "Alarm Page";
    if (pathname.startsWith("/admin")) return "RMMS - Admin & Audit Log";
    if (pathname.startsWith("/master-data/sites")) return "Master Data - Sites";
    if (pathname.startsWith("/master-data/equipment")) return "Master Data - Equipment";
    if (pathname.startsWith("/master-data/users")) return "Master Data - Users";
    if (pathname.startsWith("/master-data/roles")) return "Master Data - Roles";
    if (pathname.startsWith("/profile")) return "Operator Profile";
    if (pathname.startsWith("/help")) return "RMMS Help & Guide";
    if (pathname.startsWith("/sites/")) {
      const code = pathname.replace("/sites/", "").split("/")[0]?.toUpperCase();
      const site = SITES_DATA.find((s) => s.code.toUpperCase() === code || s.icao === code);
      return site ? `Site - ${site.icao} (${site.name})` : `Site - ${code}`;
    }
    return "DGCA RMMS";
  }, [pathname]);

  const filteredSites = useMemo(() => {
    const q = siteQuery.trim().toLowerCase();
    if (!q) return SITES_DATA;
    return SITES_DATA.filter(
      (s) =>
        s.icao.toLowerCase().includes(q) ||
        s.iata.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.province.toLowerCase().includes(q),
    );
  }, [siteQuery]);

  const isAlarmPage = pathname.startsWith("/alarms");
  const isLoginPage = pathname.startsWith("/login");

  if (isLoginPage) {
    return <div className="h-screen w-screen overflow-hidden bg-[#001237] text-white">{children}</div>;
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#001237] text-white select-none">
      {/* 1. VTScada Top Window Title / Status Bar (36px, #4C4C4C) */}
      <header className="relative z-40 flex h-9 shrink-0 items-center justify-between border-b border-[#262626] bg-[#4C4C4C] px-3 text-xs">
        {/* Left: VTScada-inspired DGCA RMMS Brand */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-90">
          <Image
            src="/dgca-logo.webp"
            alt="DGCA Indonesia"
            width={20}
            height={20}
            className="h-5 w-5 object-contain"
          />
          <span className="text-[14px] font-bold tracking-wide text-white">
            DGCA <span className="font-semibold text-[#E4E4E7]">RMMS</span>
          </span>
        </Link>

        {/* Center: Active Page Title */}
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[14px] font-medium tracking-wide text-[#F4F4F5]">
          {pageTitle}
        </div>

        {/* Right: Quick Controls + Blinking Alarm Bell + Clock/User */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setNavOpen((prev) => !prev)}
            title="Site & Page Directory"
            className="flex h-6 items-center gap-1 rounded border border-[#666666] bg-[#3E3E3E] px-2 text-[11px] text-[#E4E4E7] hover:border-[#00D4FF] hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#00D4FF]" />
            <span className="hidden sm:inline">Sites (38)</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            title={isMuted ? "Unmute Alarm Audio" : "Mute Alarm Audio"}
            className="flex h-6 w-6 items-center justify-center rounded border border-transparent text-[#D4D4D8] hover:border-[#666666] hover:bg-[#3E3E3E] hover:text-white"
          >
            {isMuted ? <BellOff className="h-3.5 w-3.5 text-[#A1A1AA]" /> : null}
          </button>

          {/* VTScada Flashing Red Alarm Bell */}
          <Link
            href="/alarms"
            title={`${unackedCount} Unacknowledged Alarms`}
            className="relative flex h-6 items-center gap-1 rounded px-1.5 hover:bg-[#3E3E3E]"
          >
            <Bell
              className={`h-4 w-4 ${
                unackedCount > 0
                  ? "vt-alarm-blink text-[#FF3B30] fill-[#FF3B30]"
                  : "text-[#22C55E]"
              }`}
            />
            {unackedCount > 0 && (
              <span className="rounded bg-[#DC2626] px-1 py-0.2 font-mono text-[10px] font-bold leading-none text-white tabular-nums">
                {unackedCount}
              </span>
            )}
          </Link>

          <div className="flex flex-col items-end border-l border-[#666666] pl-2.5 leading-tight">
            <span className="font-mono text-[10px] text-[#E4E4E7] tabular-nums">{clockText}</span>
            <Link
              href="/profile"
              title="Operator Profile"
              className="w-full rounded-sm bg-[#3A3A3A] px-1.5 text-center text-[10px] text-[#D4D4D8] hover:bg-[#005E78] hover:text-white"
            >
              {currentUser}
            </Link>
          </div>
        </div>
      </header>

      {/* 2. VTScada Dark-Tech HUD Sub-Header Banner (shown on Overview & Site Detail) */}
      {!isAlarmPage && (
        <div className="relative z-30 flex h-10 shrink-0 items-center justify-center overflow-hidden border-b border-[#0D4A80] bg-[#001237]">
          {/* Left & Right HUD angled tech slashes */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-full w-full max-w-[1100px] bg-gradient-to-r from-transparent via-[#005E78]/85 to-transparent" />
          </div>
          <div className="relative flex items-center gap-4 px-6">
            <div className="hidden items-center gap-1 md:flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-3 w-1.5 -skew-x-25 bg-[#00D4FF]"
                  style={{ opacity: 0.35 + i * 0.15 }}
                />
              ))}
            </div>
            <div className="border-x-2 border-[#00D4FF] bg-[#004A63]/80 px-6 py-1 shadow-[0_0_16px_rgba(0,212,255,0.28)]">
              <h1 className="text-center text-sm font-bold tracking-wider text-white uppercase sm:text-base">
                DGCA Remote Maintenance &amp; Monitoring System
              </h1>
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {[4, 3, 2, 1, 0].map((i) => (
                <span
                  key={i}
                  className="h-3 w-1.5 skew-x-25 bg-[#00D4FF]"
                  style={{ opacity: 0.35 + i * 0.15 }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        {children}

        {/* Quick Site & Page Directory Drawer */}
        {navOpen && (
          <div className="absolute inset-0 z-50 flex bg-black/50 backdrop-blur-[1px]">
            <div className="flex h-full w-80 flex-col border-r border-[#00D4FF]/50 bg-[#021436] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#0D4A80] bg-[#041E48] px-3 py-2">
                <span className="text-xs font-bold tracking-wider text-[#00D4FF] uppercase">
                  VTScada Page &amp; Site Directory
                </span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  className="rounded p-1 text-[#94A3B8] hover:bg-[#0D4A80] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="border-b border-[#0D4A80] p-2.5">
                <div className="flex flex-col gap-1">
                  {[
                    { href: "/", label: "Overview & MapSite (EMS)", active: pathname === "/" },
                    { href: "/sites", label: "Site Directory (38 Airports)", active: pathname === "/sites" },
                    { href: "/network", label: "Network & Tunnel Links", active: pathname.startsWith("/network") },
                    { href: "/data-monitor", label: "Data Monitor (Param Matrix)", active: pathname.startsWith("/data-monitor") },
                    { href: "/reports", label: "MOS 172 Reports & Export", active: pathname.startsWith("/reports") },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setNavOpen(false)}
                      className={`rounded px-2.5 py-1.5 text-xs font-medium ${
                        item.active
                          ? "bg-[#0080FF]/30 text-[#00FFFF] border border-[#00D4FF]/50"
                          : "text-[#CBD5E1] hover:bg-[#0D4A80]/50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/alarms"
                    onClick={() => setNavOpen(false)}
                    className={`flex items-center justify-between rounded px-2.5 py-1.5 text-xs font-medium ${
                      pathname.startsWith("/alarms")
                        ? "bg-[#0080FF]/30 text-[#00FFFF] border border-[#00D4FF]/50"
                        : "text-[#CBD5E1] hover:bg-[#0D4A80]/50"
                    }`}
                  >
                    <span>Alarm Page (ISA-18.2)</span>
                    {unackedCount > 0 && (
                      <span className="rounded bg-[#DC2626] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        {unackedCount}
                      </span>
                    )}
                  </Link>
                </div>

                <div className="mt-2.5 border-t border-[#0D4A80] pt-2">
                  <div className="mb-1 px-1 text-[10px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    Admin &amp; Master Data
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {[
                      { href: "/admin", label: "Admin & Audit", icon: Shield },
                      { href: "/master-data/sites", label: "MD: Sites" },
                      { href: "/master-data/equipment", label: "MD: Equip" },
                      { href: "/master-data/users", label: "MD: Users" },
                      { href: "/master-data/roles", label: "MD: Roles" },
                      { href: "/profile", label: "Profile", icon: UserRound },
                      { href: "/help", label: "Help", icon: HelpCircle },
                      { href: "/login", label: "Login" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setNavOpen(false)}
                        className={`rounded px-2 py-1 text-[11px] font-medium ${
                          pathname === item.href
                            ? "bg-[#005E78] text-white"
                            : "text-[#CBD5E1] hover:bg-[#0D4A80]/50"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="relative mt-2.5">
                  <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    value={siteQuery}
                    onChange={(e) => setSiteQuery(e.target.value)}
                    placeholder="Filter ICAO / Airport..."
                    className="w-full rounded border border-[#0D4A80] bg-[#001237] py-1.5 pl-7 pr-2 text-xs text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="vt-scroll flex-1 overflow-y-auto p-2">
                <div className="space-y-1">
                  {filteredSites.map((site) => {
                    const active = pathname === `/sites/${site.code}`;
                    const dotColor =
                      site.connectionStatus === "CONNECTION TO CENTRAL OFF"
                        ? "bg-[#64748B]"
                        : site.eqState === "alarm"
                          ? "bg-[#EF4444]"
                          : site.eqState === "warning"
                            ? "bg-[#F97316]"
                            : "bg-[#22C55E]";
                    return (
                      <Link
                        key={site.code}
                        href={`/sites/${site.code}`}
                        onClick={() => setNavOpen(false)}
                        className={`flex items-center justify-between rounded px-2 py-1.5 text-xs transition-colors ${
                          active
                            ? "bg-[#0080FF]/30 text-[#00FFFF] border border-[#00D4FF]/40"
                            : "text-[#CBD5E1] hover:bg-[#0D4A80]/40"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
                          <span className="font-mono font-bold text-[#00D4FF]">{site.icao}</span>
                          <span className="truncate text-[#E2E8F0]">{site.name}</span>
                        </div>
                        <span className="ml-2 shrink-0 font-mono text-[10px] text-[#94A3B8] tabular-nums">
                          {site.adjAvg}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex-1" onClick={() => setNavOpen(false)} />
          </div>
        )}
      </main>

      {/* 3. VTScada Bottom Taskbar (26px, #4C4C4C) */}
      <footer className="z-40 flex h-[26px] shrink-0 items-center justify-between border-t border-[#262626] bg-[#4C4C4C] px-1.5 text-[11px]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setNavOpen((prev) => !prev)}
            title="Open Navigation Menu"
            className="flex h-5 w-5 items-center justify-center rounded-sm text-[#E4E4E7] hover:bg-[#666666]"
          >
            <Menu className="h-3.5 w-3.5" />
          </button>
          <Link
            href="/"
            title="Overview"
            className="flex h-5 w-5 items-center justify-center rounded-sm text-[#E4E4E7] hover:bg-[#666666]"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </Link>

          <div className="mx-1 h-3.5 w-px bg-[#666666]" />

          {/* Open Window Tabs */}
          <Link
            href="/"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname === "/"
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Overview</span>
            <Pin className="h-2.5 w-2.5 text-[#D4D4D8]" />
          </Link>

          <Link
            href="/sites"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname === "/sites"
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Sites</span>
          </Link>

          <Link
            href="/network"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname.startsWith("/network")
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Network</span>
          </Link>

          <Link
            href="/data-monitor"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname.startsWith("/data-monitor")
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Data Monitor</span>
          </Link>

          <Link
            href="/alarms"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname.startsWith("/alarms")
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Alarm Page</span>
            {unackedCount > 0 && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
            )}
          </Link>

          <Link
            href="/reports"
            className={`flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname.startsWith("/reports")
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Reports</span>
          </Link>

          <Link
            href={`/sites/${recentSiteCode}`}
            className={`hidden sm:flex h-5 items-center gap-1.5 rounded-t-sm px-2.5 text-[11px] whitespace-nowrap ${
              pathname.startsWith("/sites/")
                ? "bg-[#6B6B6B] font-medium text-white shadow-inner"
                : "bg-[#3E3E3E] text-[#D4D4D8] hover:bg-[#575757]"
            }`}
          >
            <span>Site: {recentSiteCode}</span>
          </Link>
        </div>

        <div className="hidden items-center gap-3 pr-2 text-[10px] text-[#D4D4D8] sm:flex">
          <span>FIR: WIIF / WAAF</span>
          <span className="font-mono text-[#7EF9A3]">38 SITES</span>
        </div>
      </footer>
    </div>
  );
}
