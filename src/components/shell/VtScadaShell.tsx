"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bell,
  Clock,
  Database,
  FileText,
  LayoutGrid,
  LogIn,
  Menu,
  Network,
  Pin,
  Search,
  UserRound,
  Volume2,
  VolumeX,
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
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#020b1f] text-white select-none">
      {/* 1. Glassmorphic Top Command Header */}
      <header className="relative z-40 flex h-11 shrink-0 items-center justify-between border-b border-[#00FFFF]/25 bg-[#030e26]/85 px-4 text-xs backdrop-blur-md">
        {/* Left: DGCA RMMS Brand */}
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-90">
          <Image
            src="/dgca-logo.webp"
            alt="DGCA Indonesia"
            width={22}
            height={22}
            className="h-5.5 w-5.5 object-contain"
          />
          <span className="font-robotic text-[15px] font-bold tracking-wider text-white">
            DGCA <span className="text-[#00FFFF]">RMMS</span>
          </span>
        </Link>

        {/* Center: Active Page Title */}
        <div className="font-robotic pointer-events-none hidden lg:block absolute left-1/2 -translate-x-1/2 text-[13px] font-bold tracking-wider text-[#E0F7FF]">
          {pageTitle}
        </div>

        {/* Right: Sites, Audio Mute, Alarm Pill, Clock, Operator Profile */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNavOpen((prev) => !prev)}
            title="Site & Page Directory"
            className="flex h-7 items-center gap-1.5 rounded border border-[#00D4FF]/35 bg-[#041b44]/75 px-2.5 text-[11px] font-semibold text-[#E4E4E7] transition hover:border-[#00FFFF] hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#00FFFF]" />
            <span className="hidden sm:inline">Sites (38)</span>
          </button>

          {/* Audio Mute Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            title={isMuted ? "Unmute Alarm Audio" : "Mute Alarm Audio"}
            className={`flex h-7 w-7 items-center justify-center rounded border transition ${
              isMuted
                ? "border-[#F97316]/50 bg-[#F97316]/15 text-[#FDBA74] hover:border-[#F97316]"
                : "border-[#00D4FF]/30 bg-[#041b44]/70 text-[#7EF9A3] hover:border-[#00FFFF]"
            }`}
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          {/* Alarm Status Pill */}
          <Link
            href="/alarms"
            title={`${unackedCount} Unacknowledged Alarms`}
            className={`flex h-7 items-center gap-1.5 rounded border px-2.5 text-[11px] font-semibold transition ${
              unackedCount > 0
                ? "border-[#EF4444]/65 bg-[#EF4444]/15 text-[#FCA5A5] hover:border-[#EF4444] hover:bg-[#EF4444]/25"
                : "border-[#22C55E]/40 bg-[#22C55E]/10 text-[#7EF9A3] hover:border-[#22C55E]"
            }`}
          >
            <Bell
              className={`h-3.5 w-3.5 ${
                unackedCount > 0 ? "vt-alarm-blink text-[#EF4444] fill-[#EF4444]" : "text-[#22C55E]"
              }`}
            />
            <span className="hidden md:inline">Alarms</span>
            {unackedCount > 0 && (
              <span className="rounded bg-[#DC2626] px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-white tabular-nums">
                {unackedCount}
              </span>
            )}
          </Link>

          {/* Live Clock */}
          <div className="hidden h-7 items-center gap-1.5 rounded border border-[#00D4FF]/25 bg-[#020B1F]/70 px-2.5 font-mono text-[11px] text-[#00FFFF] tabular-nums sm:flex">
            <Clock className="h-3 w-3 text-[#00D4FF]" />
            <span>{clockText}</span>
          </div>

          {/* Operator Profile Pill */}
          <Link
            href="/profile"
            title="Operator Profile"
            className="flex h-7 items-center gap-1.5 rounded border border-[#00D4FF]/40 bg-[#041b44]/85 px-2.5 text-[11px] font-semibold text-white transition hover:border-[#00FFFF] hover:bg-[#005E78]/80"
          >
            <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#00FFFF]/60 bg-[#00D4FF]/15 text-[#00FFFF]">
              <UserRound className="h-3 w-3" />
            </span>
            <span className="max-w-[90px] truncate font-mono text-[11px]">{currentUser}</span>
          </Link>
        </div>
      </header>

      {/* 2. Robotic Cybernetic HUD Sub-Header Banner */}
      {!isAlarmPage && (
        <div className="relative z-30 flex h-10 shrink-0 items-center justify-center overflow-hidden border-b border-[#00FFFF]/25 bg-[#020b1f]/90 backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-full w-full max-w-[1200px] bg-gradient-to-r from-transparent via-[#005E78]/65 to-transparent" />
          </div>
          <div className="relative flex items-center gap-4 px-6">
            <div className="hidden items-center gap-1 md:flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-3 w-1.5 -skew-x-25 bg-[#00FFFF]"
                  style={{ opacity: 0.3 + i * 0.17 }}
                />
              ))}
            </div>
            <div
              className="border-x-2 border-[#00FFFF] bg-[#003b52]/75 px-7 py-1 shadow-[0_0_20px_rgba(0,255,255,0.28)]"
              style={{
                clipPath: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
              }}
            >
              <h1 className="font-robotic text-center text-sm font-bold tracking-[0.16em] text-white uppercase sm:text-base">
                DGCA Remote Maintenance &amp; Monitoring System
              </h1>
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {[4, 3, 2, 1, 0].map((i) => (
                <span
                  key={i}
                  className="h-3 w-1.5 skew-x-25 bg-[#00FFFF]"
                  style={{ opacity: 0.3 + i * 0.17 }}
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
          <div className="absolute inset-0 z-50 flex bg-black/60 backdrop-blur-xs">
            <div className="flex h-full w-84 flex-col border-r border-[#00D4FF]/45 bg-[#041434]/95 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[#00D4FF]/25 bg-[#061c48]/90 px-4 py-3">
                <span className="font-robotic text-sm font-bold tracking-wide text-[#00FFFF]">
                  RMMS Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  className="rounded p-1 text-[#CBD5E1] hover:bg-[#0D4A80] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="vt-scroll flex-1 overflow-y-auto p-3 space-y-4">
                {/* Main Operational Pages */}
                <div>
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    Operational Console
                  </div>
                  <div className="flex flex-col gap-1">
                    {[
                      { href: "/", label: "Overview & MapSite", icon: LayoutGrid, active: pathname === "/" },
                      { href: "/sites", label: "Site Directory (38 Airports)", icon: Activity, active: pathname === "/sites" },
                      { href: "/network", label: "Network & Tunnel Links", icon: Network, active: pathname.startsWith("/network") },
                      { href: "/data-monitor", label: "Data Monitor Matrix", icon: Database, active: pathname.startsWith("/data-monitor") },
                      { href: "/reports", label: "MOS 172 Reports", icon: FileText, active: pathname.startsWith("/reports") },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setNavOpen(false)}
                          className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition ${
                            item.active
                              ? "border border-[#00D4FF]/60 bg-[#0080FF]/25 text-white"
                              : "text-[#E2E8F0] hover:bg-[#0D4A80]/45 hover:text-white"
                          }`}
                        >
                          <Icon className={`h-4 w-4 shrink-0 ${item.active ? "text-[#00FFFF]" : "text-[#94A3B8]"}`} />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                    <Link
                      href="/alarms"
                      onClick={() => setNavOpen(false)}
                      className={`flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium transition ${
                        pathname.startsWith("/alarms")
                          ? "border border-[#00D4FF]/60 bg-[#0080FF]/25 text-white"
                          : "text-[#E2E8F0] hover:bg-[#0D4A80]/45 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Bell className={`h-4 w-4 shrink-0 ${unackedCount > 0 ? "text-[#EF4444]" : "text-[#94A3B8]"}`} />
                        <span>Alarm Console</span>
                      </span>
                      {unackedCount > 0 && (
                        <span className="rounded bg-[#DC2626] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                          {unackedCount}
                        </span>
                      )}
                    </Link>
                  </div>
                </div>

                {/* Admin & Master Data */}
                <div className="border-t border-[#00D4FF]/20 pt-3">
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    Admin &amp; Master Data
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { href: "/admin", label: "Admin & Audit" },
                      { href: "/master-data/sites", label: "Master Sites" },
                      { href: "/master-data/equipment", label: "Master Equip" },
                      { href: "/master-data/users", label: "Master Users" },
                      { href: "/master-data/roles", label: "Master Roles" },
                      { href: "/help", label: "Help & Guide" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setNavOpen(false)}
                        className={`rounded-md px-2.5 py-2 text-xs font-medium transition ${
                          pathname === item.href
                            ? "border border-[#00D4FF]/60 bg-[#005E78] text-white"
                            : "bg-[#020B1F]/50 text-[#E2E8F0] hover:bg-[#0D4A80]/50 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Account: Profile & Login */}
                <div className="border-t border-[#00D4FF]/20 pt-3">
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    Operator Account
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href="/profile"
                      onClick={() => setNavOpen(false)}
                      className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium transition ${
                        pathname === "/profile"
                          ? "border border-[#00D4FF]/60 bg-[#005E78] text-white"
                          : "bg-[#020B1F]/50 text-[#E2E8F0] hover:bg-[#0D4A80]/50 hover:text-white"
                      }`}
                    >
                      <UserRound className="h-3.5 w-3.5 text-[#00FFFF]" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setNavOpen(false)}
                      className="flex items-center gap-2 rounded-md bg-[#020B1F]/50 px-2.5 py-2 text-xs font-medium text-[#E2E8F0] transition hover:bg-[#0D4A80]/50 hover:text-white"
                    >
                      <LogIn className="h-3.5 w-3.5 text-[#7EF9A3]" />
                      <span>Login / Switch</span>
                    </Link>
                  </div>
                </div>

                {/* Quick Site Jump */}
                <div className="border-t border-[#00D4FF]/20 pt-3">
                  <div className="mb-1.5 px-2 text-[11px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    Quick Site Jump (38)
                  </div>
                  <div className="relative mb-2">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#00D4FF]" />
                    <input
                      type="text"
                      value={siteQuery}
                      onChange={(e) => setSiteQuery(e.target.value)}
                      placeholder="Search ICAO / Airport..."
                      className="w-full rounded-md border border-[#00D4FF]/35 bg-[#020B1F]/80 py-1.5 pl-8 pr-2 text-xs text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
                    />
                  </div>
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
                          className={`flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                            active
                              ? "border border-[#00D4FF]/50 bg-[#0080FF]/30 text-[#00FFFF]"
                              : "text-[#E2E8F0] hover:bg-[#0D4A80]/45"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
                            <span className="font-mono font-bold text-[#00FFFF]">{site.icao}</span>
                            <span className="truncate">{site.name}</span>
                          </div>
                          <span className="ml-2 shrink-0 font-mono text-[11px] text-[#94A3B8] tabular-nums">
                            {site.adjAvg}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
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
      </footer>
    </div>
  );
}
