"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SITES_DATA } from "@/src/data/rmmsData";

export interface MasterSite {
  code: string;
  icao: string;
  iata: string;
  name: string;
  province: string;
  connectionStatus: "CONNECTED" | "CONNECTION TO CENTRAL OFF";
}

export interface MasterEquipment {
  id: string;
  siteCode: string;
  siteIcao: string;
  name: string;
  status: "NORMAL" | "OFF" | "ALARM" | "WARNING" | "STANDBY" | "UNCOUPLE";
  avail: string;
  info: string;
}

export interface MasterUser {
  id: string;
  username: string;
  fullName: string;
  role: string;
  siteScope: string;
  active: boolean;
}

export interface MasterRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface AuditEntry {
  id: string;
  ts: string;
  actor: string;
  action: string;
  target: string;
}

const STORE_KEY = "rmms-v3-master-store";
const STORE_EVENT = "rmms-v3-master-updated";
const USER_KEY = "rmms-v3-session-user";

interface StoreSnapshot {
  sites: MasterSite[];
  equipment: MasterEquipment[];
  users: MasterUser[];
  roles: MasterRole[];
  auditLogs: AuditEntry[];
}

function buildInitialSnapshot(): StoreSnapshot {
  const sites: MasterSite[] = SITES_DATA.map((s) => ({
    code: s.code,
    icao: s.icao,
    iata: s.iata,
    name: s.name,
    province: s.province,
    connectionStatus: s.connectionStatus,
  }));

  const equipment: MasterEquipment[] = SITES_DATA.flatMap((s) =>
    s.equipment.map((eq, idx) => ({
      id: `${s.code}-${eq.name}-${idx}`,
      siteCode: s.code,
      siteIcao: s.icao,
      name: eq.name,
      status: eq.status,
      avail: eq.avail,
      info: eq.info,
    })),
  );

  const roles: MasterRole[] = [
    {
      id: "role-admin",
      name: "Super Admin",
      description: "Full national CNS supervision, master data CRUD, and audit access",
      permissions: ["view_map", "ack_alarms", "export_reports", "manage_master_data", "manage_users"],
    },
    {
      id: "role-supv",
      name: "CNS Supervisor",
      description: "FIR-wide monitoring, alarm acknowledgement, and MOS 172 reporting",
      permissions: ["view_map", "ack_alarms", "export_reports"],
    },
    {
      id: "role-op",
      name: "Site Operator",
      description: "Single-airport CNS telemetry and local alarm triage",
      permissions: ["view_map", "ack_alarms"],
    },
    {
      id: "role-view",
      name: "Read-Only Observer",
      description: "View-only access to national map and availability reports",
      permissions: ["view_map", "export_reports"],
    },
  ];

  const users: MasterUser[] = [
    { id: "u-1", username: "demo", fullName: "Demo Operator", role: "Super Admin", siteScope: "ALL", active: true },
    { id: "u-2", username: "wiif_supv", fullName: "Jakarta FIR Supervisor", role: "CNS Supervisor", siteScope: "WIIF", active: true },
    { id: "u-3", username: "waaf_supv", fullName: "Makassar FIR Supervisor", role: "CNS Supervisor", siteScope: "WAAF", active: true },
    { id: "u-4", username: "wiii_ops", fullName: "Cengkareng CNS Tech", role: "Site Operator", siteScope: "WIII", active: true },
  ];

  const auditLogs: AuditEntry[] = [
    { id: "aud-1", ts: "2026-12-08 08:00:00", actor: "demo", action: "SESSION_LOGIN", target: "RMMS Console" },
    { id: "aud-2", ts: "2026-12-08 08:15:12", actor: "wiif_supv", action: "ACK_ALARM", target: "Surabaya_NAV · DME" },
    { id: "aud-3", ts: "2026-12-08 09:02:45", actor: "demo", action: "EXPORT_REPORT", target: "MOS 172-03 CSV" },
  ];

  return { sites, equipment, users, roles, auditLogs };
}

const INITIAL_JSON = JSON.stringify(buildInitialSnapshot());

function subscribe(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener(STORE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(STORE_EVENT, cb);
  };
}

function getSnapshotRaw(): string {
  if (typeof window === "undefined") return INITIAL_JSON;
  return window.localStorage.getItem(STORE_KEY) || INITIAL_JSON;
}

function getServerSnapshotRaw(): string {
  return INITIAL_JSON;
}

function getSessionUserSnapshot(): string {
  if (typeof window === "undefined") return "demo";
  return window.sessionStorage.getItem(USER_KEY) || "demo";
}

function getServerUserSnapshot(): string {
  return "demo";
}

export function setSessionUser(username: string) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(USER_KEY, username.trim() || "demo");
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function useMasterDataStore() {
  const raw = useSyncExternalStore(subscribe, getSnapshotRaw, getServerSnapshotRaw);
  const currentUser = useSyncExternalStore(subscribe, getSessionUserSnapshot, getServerUserSnapshot);

  let data: StoreSnapshot;
  try {
    data = JSON.parse(raw) as StoreSnapshot;
  } catch {
    data = buildInitialSnapshot();
  }

  const commit = useCallback(
    (updater: (prev: StoreSnapshot) => StoreSnapshot, audit?: { action: string; target: string }) => {
      if (typeof window === "undefined") return;
      const currentRaw = window.localStorage.getItem(STORE_KEY) || INITIAL_JSON;
      const prev = JSON.parse(currentRaw) as StoreSnapshot;
      const next = updater(prev);
      if (audit) {
        const now = new Date().toISOString().replace("T", " ").slice(0, 19);
        const actor = window.sessionStorage.getItem(USER_KEY) || "demo";
        next.auditLogs = [
          { id: `aud-${Date.now()}`, ts: now, actor, action: audit.action, target: audit.target },
          ...next.auditLogs,
        ].slice(0, 100);
      }
      window.localStorage.setItem(STORE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORE_EVENT));
    },
    [],
  );

  return {
    ...data,
    currentUser,
    commit,
  };
}
