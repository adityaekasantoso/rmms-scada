export type ForegroundStatus =
  | "off"
  | "normal"
  | "standby"
  | "warning"
  | "alarm"
  | "local"
  | "stale"
  | "uncoupled";

export type BackgroundConn = "normal" | "stale" | "out-of-scan" | "local";

export interface EquipmentRow {
  name: string;
  avail: string;
  status: "NORMAL" | "OFF" | "ALARM" | "WARNING" | "STANDBY" | "UNCOUPLE";
  info: string;
}

export const EQUIPMENT_CATEGORIES = ["NAV", "COM", "SURV"] as const;

export type EquipmentCategory = (typeof EQUIPMENT_CATEGORIES)[number];

export const EQUIPMENT_CATEGORY_LABELS: Record<EquipmentCategory, string> = {
  NAV: "Navigation",
  COM: "Communication",
  SURV: "Surveillance",
};

export const EQUIPMENT_CATEGORY_DETAILS: Record<EquipmentCategory, string> = {
  NAV: "Navigation · DVOR, DME, ILS (GP/LLZ)",
  COM: "Communication · RX/TX",
  SURV: "Surveillance · Radar",
};

export function getEquipmentCategory(name: string): EquipmentCategory {
  const normalizedName = name.trim().toUpperCase();

  if (/^(?:RX|TX|VHF|TRX)(?:\d|$|[_\s-])/.test(normalizedName)) return "COM";
  if (/^(?:RADAR|MSSR|PSR)(?:\d|$|[_\s-])/.test(normalizedName)) return "SURV";
  if (/^(?:DME|DVOR|ILS|GP|LLZ)(?:\d|$|[_\s-])/.test(normalizedName)) return "NAV";
  return "NAV";
}

export function getEquipmentCategoryCounts(
  equipment: readonly EquipmentRow[],
): Record<EquipmentCategory, number> {
  const counts: Record<EquipmentCategory, number> = {
    NAV: 0,
    COM: 0,
    SURV: 0,
  };

  for (const item of equipment) {
    counts[getEquipmentCategory(item.name)] += 1;
  }

  return counts;
}

export interface SiteRecord {
  code: string;
  icao: string;
  iata: string;
  name: string;
  fullName: string;
  province: string;
  lat?: number;
  lng?: number;
  imageData?: string | null;
  x: number;
  y: number;
  eqState: ForegroundStatus;
  connState: BackgroundConn;
  connectionStatus: "CONNECTED" | "CONNECTION TO CENTRAL OFF";
  rawAvg: string;
  adjAvg: string;
  zeroVhf: boolean;
  silentDisconnect: boolean;
  issue: string;
  freq: string;
  lastUpdate: string;
  equipment: EquipmentRow[];
}

export function getSiteStatusCategory(
  site: SiteRecord,
): "normal" | "warning" | "alarm" | "off" {
  switch (site.eqState) {
    case "normal":
    case "standby":
    case "local":
      return "normal";
    case "warning":
      return "warning";
    case "alarm":
      return "alarm";
    case "off":
    case "stale":
    case "uncoupled":
      return "off";
  }
}

export interface AlarmRecord {
  id: number;
  prio: 1 | 2 | 3 | 4;
  ts: string;
  acked: boolean;
  tab: "current" | "unacked" | "active" | "history" | "shelved" | "disabled" | "suppressed" | "configured";
  status: "Alarm" | "Trip" | "Info";
  area: string;
  desc: string;
}

export function getAlarmRecordCategory(
  record: Pick<AlarmRecord, "area" | "desc">,
): EquipmentCategory {
  const categoryFromArea = EQUIPMENT_CATEGORIES.find((category) =>
    record.area.toUpperCase().endsWith(`_${category}`),
  );
  if (categoryFromArea) return categoryFromArea;

  const equipmentName = record.desc.match(
    /\b(?:DVOR|DME|ILS|GP|LLZ|RADAR|RX\d*|TX\d*)\b/i,
  )?.[0];
  return equipmentName ? getEquipmentCategory(equipmentName) : "NAV";
}

export const EQ_COLORS: Record<ForegroundStatus, string> = {
  off: "#FFFFFF",
  normal: "#15803D",
  standby: "#15803D",
  warning: "#F97316",
  alarm: "#DC2626",
  local: "#15803D",
  stale: "#FFFFFF",
  uncoupled: "#FFFFFF",
};

export const CONN_COLORS: Record<BackgroundConn, string> = {
  normal: "#0F172A",
  stale: "#2563EB",
  "out-of-scan": "#2563EB",
  local: "#2563EB",
};

export const CONN_LABELS: Record<BackgroundConn, string> = {
  normal: "Normal (Slate)",
  stale: "Stale (Blue)",
  "out-of-scan": "Out of Scan (Blue)",
  local: "Local (Blue)",
};

export const REPORT_WINDOW = {
  startUtc: "2026-12-01 02:59:09",
  endUtc: "2026-12-02 02:59:09",
};

export const SITES_DATA: SiteRecord[] = [
  {
    code: "AMBON", icao: "WAPP", iata: "AMQ", name: "Ambon", fullName: "Pattimura, Ambon", province: "Maluku",
    x: 742, y: 268, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.19%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (96.30%)",
    freq: "118.200 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_04", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_04", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "BALIKPAPAN", icao: "WALL", iata: "BPN", name: "Balikpapan", fullName: "SAMS Sepinggan, Balikpapan", province: "Kalimantan Timur",
    x: 492, y: 234, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "98.61%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (94.50%)",
    freq: "120.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "94.50%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_25", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "LLZ_25", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "BANDAACEH", icao: "WITT", iata: "BTJ", name: "Banda Aceh", fullName: "Sultan Iskandar Muda, Banda Aceh", province: "Aceh",
    x: 74, y: 84, eqState: "warning", connState: "stale",
    connectionStatus: "CONNECTED", rawAvg: "84.07%", adjAvg: "86.17%",
    zeroVhf: false, silentDisconnect: false,
    issue: "GP WARNING (94.50%) + Radio Link Uncoupled",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "GP", avail: "94.50%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "LLZ", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "0.00%", status: "UNCOUPLE", info: "RADIO LINK UNCOUPLED" },
    ],
  },
  {
    code: "BANDAR LAMPUNG", icao: "WILL", iata: "TKG", name: "Bandar Lampung", fullName: "Radin Inten II, Lampung", province: "Lampung",
    x: 238, y: 318, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.55%", adjAvg: "99.75%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.800 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "BANJARMASIN", icao: "WAOO", iata: "BDJ", name: "Banjarmasin", fullName: "Syamsudin Noor, Banjarmasin", province: "Kalimantan Selatan",
    x: 448, y: 274, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.67%", adjAvg: "99.87%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "122.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "BATAM", icao: "WIDD", iata: "BTH", name: "Batam", fullName: "Hang Nadim, Batam", province: "Kepulauan Riau",
    x: 224, y: 180, eqState: "alarm", connState: "stale",
    connectionStatus: "CONNECTED", rawAvg: "84.65%", adjAvg: "86.75%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME ALARM (80.50%) + Radio Link Down",
    freq: "118.700 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "80.50%", status: "ALARM", info: "EQUIPMENT ALARM ACTIVE" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.10%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
    ],
  },
  {
    code: "BENGKULU", icao: "WIGG", iata: "BKS", name: "Bengkulu", fullName: "Fatmawati Soekarno, Bengkulu", province: "Bengkulu",
    x: 178, y: 268, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.900 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "BIAK", icao: "WABB", iata: "BIK", name: "Biak", fullName: "Frans Kaisiepo, Biak", province: "Papua",
    x: 896, y: 205, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.74%", adjAvg: "99.94%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.700 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_11", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_11", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "CENGKARENG", icao: "WIII", iata: "CGK", name: "Cengkareng", fullName: "Soekarno-Hatta, Cengkareng", province: "Banten",
    x: 288, y: 348, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.74%", adjAvg: "99.94%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME_CGK", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DME_DKI", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR_CGK", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR_DKI", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_07L", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_07R", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_25L", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_25R", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_07L", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_07R", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_25L", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_25R", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "DENPASAR", icao: "WADD", iata: "DPS", name: "Denpasar", fullName: "I Gusti Ngurah Rai, Denpasar", province: "Bali",
    x: 494, y: 376, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "98.78%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (93.60%)",
    freq: "119.700 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "93.60%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "HALIM", icao: "WIHH", iata: "HLP", name: "Halim", fullName: "Halim Perdanakusuma, Jakarta", province: "DKI Jakarta",
    x: 300, y: 355, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.74%", adjAvg: "99.94%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.750 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_24", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_24", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "JAMBI", icao: "WIJJ", iata: "DJB", name: "Jambi", fullName: "Sultan Thaha, Jambi", province: "Jambi",
    x: 204, y: 244, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.72%", adjAvg: "99.92%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.300 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_31", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_31", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "KENDARI", icao: "WAWW", iata: "KDI", name: "Kendari", fullName: "Haluoleo, Kendari", province: "Sulawesi Tenggara",
    x: 608, y: 278, eqState: "alarm", connState: "stale",
    connectionStatus: "CONNECTED", rawAvg: "83.86%", adjAvg: "85.96%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME ALARM (81.60%) + Radio Link Down",
    freq: "118.500 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "81.60%", status: "ALARM", info: "EQUIPMENT ALARM ACTIVE" },
      { name: "DVOR", avail: "92.40%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "GP_26", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_26", avail: "99.10%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
    ],
  },
  {
    code: "KERTAJATI", icao: "WICA", iata: "KJT", name: "Kertajati", fullName: "BIJB Kertajati, Majalengka", province: "Jawa Barat",
    x: 332, y: 356, eqState: "off", connState: "stale",
    connectionStatus: "CONNECTION TO CENTRAL OFF", rawAvg: "0.00%", adjAvg: "Excluded",
    zeroVhf: true, silentDisconnect: false,
    issue: "Connection to central off - all equipment offline",
    freq: "118.600 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "DVOR", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "GP_14", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "LLZ_14", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "RX1", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "RX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "TX1", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "TX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
    ],
  },
  {
    code: "KULON PROGO", icao: "WAHI", iata: "YIA", name: "Kulon Progo", fullName: "Yogyakarta Int'l (YIA), Kulon Progo", province: "DI Yogyakarta",
    x: 364, y: 372, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "GP_11", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_11", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "LOMBOK", icao: "WADL", iata: "LOP", name: "Lombok", fullName: "Zainuddin Abdul Madjid, Lombok", province: "Nusa Tenggara Barat",
    x: 524, y: 378, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.71%", adjAvg: "99.91%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_13", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_13", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "MAKASSAR", icao: "WAAA", iata: "UPG", name: "Makassar", fullName: "Sultan Hasanuddin (MATSC), Makassar", province: "Sulawesi Selatan",
    x: 562, y: 298, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "98.87%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (92.70%)",
    freq: "124.300 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "92.70%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_03", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_21", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_03", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_21", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "MALANG", icao: "WARA", iata: "MLG", name: "Malang", fullName: "Abdul Rachman Saleh, Malang", province: "Jawa Timur",
    x: 416, y: 374, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.72%", adjAvg: "99.92%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.600 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_35", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_35", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "MANADO", icao: "WAMM", iata: "MDC", name: "Manado", fullName: "Sam Ratulangi, Manado", province: "Sulawesi Utara",
    x: 642, y: 172, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "MEDAN", icao: "WIMM", iata: "KNO", name: "Medan", fullName: "Kualanamu, Medan", province: "Sumatera Utara",
    x: 102, y: 122, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "98.45%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (94.50%)",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "94.50%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "LLZ", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "MERAUKE", icao: "WAKK", iata: "MKQ", name: "Merauke", fullName: "Mopah, Merauke", province: "Papua Selatan",
    x: 1018, y: 344, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "122.500 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "NATUNA", icao: "WION", iata: "NTX", name: "Natuna", fullName: "Ranai, Natuna", province: "Kepulauan Riau",
    x: 324, y: 112, eqState: "alarm", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "97.53%", adjAvg: "99.63%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME ALARM (83.80%)",
    freq: "118.200 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "83.80%", status: "ALARM", info: "EQUIPMENT ALARM ACTIVE" },
      { name: "DVOR", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_36", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_18", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.10%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PADANG", icao: "WIEE", iata: "PDG", name: "Padang", fullName: "Minangkabau, Padang", province: "Sumatera Barat",
    x: 138, y: 214, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.65%", adjAvg: "99.85%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PALANGKARAYA", icao: "WAGG", iata: "PKY", name: "Palangkaraya", fullName: "Tjilik Riwut, Palangkaraya", province: "Kalimantan Tengah",
    x: 424, y: 254, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.67%", adjAvg: "99.88%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "122.200 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_34", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PALEMBANG", icao: "WIPP", iata: "PLM", name: "Palembang", fullName: "SMB II, Palembang", province: "Sumatera Selatan",
    x: 224, y: 272, eqState: "warning", connState: "stale",
    connectionStatus: "CONNECTED", rawAvg: "90.17%", adjAvg: "92.27%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (96.30%) + Radio Link Uncoupled",
    freq: "118.500 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_29", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_29", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "0.00%", status: "UNCOUPLE", info: "RADIO LINK UNCOUPLED" },
    ],
  },
  {
    code: "PALU", icao: "WAFF", iata: "PLW", name: "Palu", fullName: "Mutiara SIS Al-Jufrie, Palu", province: "Sulawesi Tengah",
    x: 564, y: 224, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.90%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.200 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "RADAR", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PANGKALANBUN", icao: "WAOI", iata: "PKN", name: "Pangkalanbun", fullName: "Iskandar, Pangkalanbun", province: "Kalimantan Tengah",
    x: 394, y: 258, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.600 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PEKANBARU", icao: "WIBB", iata: "PKU", name: "Pekanbaru", fullName: "Sultan Syarif Kasim II, Pekanbaru", province: "Riau",
    x: 162, y: 186, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.66%", adjAvg: "99.86%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "PONTIANAK", icao: "WIOO", iata: "PNK", name: "Pontianak", fullName: "Supadio, Pontianak", province: "Kalimantan Barat",
    x: 364, y: 234, eqState: "warning", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.13%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME WARNING (96.30%)",
    freq: "119.000 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "96.30%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_15", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_15", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "SEMARANG", icao: "WAHS", iata: "SRG", name: "Semarang", fullName: "Ahmad Yani, Semarang", province: "Jawa Tengah",
    x: 368, y: 358, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "SENTANI", icao: "WAJJ", iata: "DJJ", name: "Sentani", fullName: "Sentani, Jayapura", province: "Papua",
    x: 1006, y: 256, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.95%", adjAvg: "100.00%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.500 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "GP", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "SIBORONGBORONG", icao: "WIMN", iata: "DTB", name: "Siborongborong", fullName: "Silangit, Siborongborong", province: "Sumatera Utara",
    x: 108, y: 152, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "122.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_27", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_27", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "SURABAYA", icao: "WARR", iata: "SUB", name: "Surabaya", fullName: "Juanda, Surabaya", province: "Jawa Timur",
    x: 422, y: 364, eqState: "alarm", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "96.06%", adjAvg: "98.16%",
    zeroVhf: false, silentDisconnect: false,
    issue: "DME ALARM (76.10%)",
    freq: "118.300 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "76.10%", status: "ALARM", info: "EQUIPMENT ALARM ACTIVE" },
      { name: "DVOR", avail: "92.40%", status: "WARNING", info: "MINOR PARAMETER DRIFT" },
      { name: "GP", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.10%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RADAR", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.30%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "TANJUNG PANDAN", icao: "WIKT", iata: "TJQ", name: "Tanjung Pandan", fullName: "H.A.S. Hanandjoeddin, Belitung", province: "Kepulauan Bangka Belitung",
    x: 296, y: 270, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.66%", adjAvg: "99.86%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP_36", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ_36", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "TARAKAN", icao: "WAQQ", iata: "TRK", name: "Tarakan", fullName: "Juwata, Tarakan", province: "Kalimantan Utara",
    x: 486, y: 148, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.70%", adjAvg: "99.90%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "118.100 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
  {
    code: "TIMIKA", icao: "WAYY", iata: "TIM", name: "Timika", fullName: "Mozes Kilangin, Timika", province: "Papua Tengah",
    x: 924, y: 298, eqState: "alarm", connState: "stale",
    connectionStatus: "CONNECTED", rawAvg: "78.83%", adjAvg: "80.93%",
    zeroVhf: false, silentDisconnect: false,
    issue: "GP ALARM (75.00%) + Radio Link Down",
    freq: "118.200 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "GP", avail: "75.00%", status: "ALARM", info: "EQUIPMENT ALARM ACTIVE" },
      { name: "LLZ", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "99.10%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.20%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
    ],
  },
  {
    code: "WAINGAPU", icao: "WATU", iata: "WGP", name: "Waingapu", fullName: "Umbu Mehang Kunda, Waingapu", province: "Nusa Tenggara Timur",
    x: 612, y: 392, eqState: "off", connState: "stale",
    connectionStatus: "CONNECTION TO CENTRAL OFF", rawAvg: "0.00%", adjAvg: "Excluded",
    zeroVhf: true, silentDisconnect: false,
    issue: "Connection to central off - all equipment offline",
    freq: "122.300 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "DVOR", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "RADAR", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "RX1", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "RX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "TX1", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
      { name: "TX2", avail: "0.00%", status: "OFF", info: "CONNECTION TO EQUIPMENT OFF" },
    ],
  },
  {
    code: "YOGYAKARTA", icao: "WAHH", iata: "JOG", name: "Yogyakarta", fullName: "Adisutjipto, Yogyakarta", province: "DI Yogyakarta",
    x: 378, y: 370, eqState: "normal", connState: "normal",
    connectionStatus: "CONNECTED", rawAvg: "99.67%", adjAvg: "99.88%",
    zeroVhf: false, silentDisconnect: false,
    issue: "",
    freq: "123.400 MHz", lastUpdate: "02:59:09 UTC",
    equipment: [
      { name: "DME", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "DVOR", avail: "99.60%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "GP", avail: "99.70%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "LLZ", avail: "99.80%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX1", avail: "99.90%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "RX2", avail: "100.00%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX1", avail: "99.40%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
      { name: "TX2", avail: "99.50%", status: "NORMAL", info: "NETWORK CONNECTION NORMAL" },
    ],
  },
];

export const ALARM_RECORDS: AlarmRecord[] = [
  { id: 1, prio: 1, ts: "2026-12-05 14:19:26", acked: false, tab: "current", status: "Alarm", area: "Surabaya_NAV", desc: "DME: Primary Alarm - Change to: No Go" },
  { id: 2, prio: 1, ts: "2026-12-05 14:19:20", acked: false, tab: "current", status: "Alarm", area: "Batam_NAV", desc: "DME: Primary Alarm - Change to: No Go" },
  { id: 3, prio: 1, ts: "2026-12-05 14:19:04", acked: false, tab: "current", status: "Alarm", area: "Kendari_NAV", desc: "DME: Primary Alarm - Change to: No Go" },
  { id: 4, prio: 1, ts: "2026-12-05 14:19:01", acked: false, tab: "current", status: "Alarm", area: "Natuna_NAV", desc: "DME: Primary Alarm - Change to: No Go" },
  { id: 5, prio: 1, ts: "2026-12-05 14:18:52", acked: false, tab: "current", status: "Alarm", area: "Timika_NAV", desc: "GP: Primary Alarm - Change to: No Go" },
  { id: 6, prio: 1, ts: "2026-12-05 14:18:40", acked: false, tab: "current", status: "Alarm", area: "Kertajati_NAV", desc: "DVOR: Comms Health - Change to: Comms Failed" },
  { id: 7, prio: 1, ts: "2026-12-05 14:18:25", acked: false, tab: "current", status: "Alarm", area: "Waingapu_SURV", desc: "RADAR: Comms Health - Change to: Comms Failed" },
  { id: 8, prio: 1, ts: "2026-12-05 14:18:10", acked: false, tab: "current", status: "Alarm", area: "BandaAceh_COM", desc: "TX2: Comms Health - Change to: Uncoupled" },
  { id: 9, prio: 2, ts: "2026-12-05 14:19:21", acked: false, tab: "current", status: "Trip", area: "Surabaya_NAV", desc: "DVOR: TX1 Main - Change to: TX2 Main" },
  { id: 10, prio: 2, ts: "2026-12-05 14:19:15", acked: false, tab: "current", status: "Trip", area: "Balikpapan_NAV", desc: "GP_25: Double Channel - Change to: Single Channel" },
  { id: 11, prio: 2, ts: "2026-12-05 14:19:08", acked: false, tab: "current", status: "Trip", area: "BandaAceh_SURV", desc: "RADAR: On Antenna - Change to: Load" },
  { id: 12, prio: 2, ts: "2026-12-05 14:18:58", acked: false, tab: "current", status: "Trip", area: "Kendari_NAV", desc: "DVOR: TX1 Main - Change to: TX2 Main" },
  { id: 13, prio: 2, ts: "2026-12-05 14:18:45", acked: false, tab: "current", status: "Trip", area: "Medan_NAV", desc: "GP: Remote - Change to: Local" },
  { id: 14, prio: 3, ts: "2026-12-05 14:18:30", acked: false, tab: "current", status: "Trip", area: "Palembang_COM", desc: "TX2: Coupled - Change to: Uncoupled" },
  { id: 15, prio: 3, ts: "2026-12-05 14:19:33", acked: true, tab: "current", status: "Trip", area: "Makassar_NAV", desc: "DME: TX1 Main - Change to: TX2 Main" },
  { id: 16, prio: 3, ts: "2026-12-05 14:19:32", acked: true, tab: "current", status: "Trip", area: "Denpasar_NAV", desc: "DME: Double Channel - Change to: Single Channel" },
  { id: 17, prio: 3, ts: "2026-12-05 14:17:55", acked: false, tab: "current", status: "Trip", area: "Pontianak_NAV", desc: "DME: On Antenna - Change to: Load" },
  { id: 18, prio: 3, ts: "2026-12-05 14:17:40", acked: false, tab: "current", status: "Trip", area: "Ambon_NAV", desc: "DME: TX1 Main - Change to: TX2 Main" },
];

/**
 * Airport marker coordinates positioned at the center of each airport's main passenger terminal (OSM aeroway=terminal).
 */
export const AIRPORT_COORDS: Record<string, [number, number]> = {
  AMBON: [-3.705238, 128.088571], // Pattimura Terminal
  BALIKPAPAN: [-1.262212, 116.898389], // Terminal Bandar Udara Sultan Aji Muhammad Sulaiman
  BANDAACEH: [5.518029, 95.417441], // Terminal Keberangkatan & Kedatangan SIM
  "BANDAR LAMPUNG": [-5.242695, 105.176223], // Radin Inten II Terminal
  BANJARMASIN: [-3.437079, 114.760617], // Terminal Bandar Udara Syamsudin Noor
  BATAM: [1.123184, 104.11559], // Hang Nadim Main Terminal
  BENGKULU: [-3.860222, 102.338761], // Fatmawati Soekarno Terminal
  BIAK: [-1.191871, 136.106402], // Frans Kaisiepo Terminal
  CENGKARENG: [-6.122211, 106.652562], // Soekarno-Hatta Terminal 2 (Center)
  DENPASAR: [-8.74356, 115.168661], // I Gusti Ngurah Rai Terminal Internasional
  HALIM: [-6.265647, 106.886], // Halim Perdanakusuma Main Terminal
  JAMBI: [-1.632449, 103.643368], // Sultan Thaha Terminal
  KENDARI: [-4.077073, 122.417251], // Haluoleo Terminal
  KERTAJATI: [-6.651938, 108.157769], // Kertajati Main Terminal
  "KULON PROGO": [-7.899685, 110.058718], // Yogyakarta International Airport (YIA) Terminal
  LOMBOK: [-8.761906, 116.273862], // Zainuddin Abdul Madjid Terminal
  MAKASSAR: [-5.076127, 119.545988], // Sultan Hasanuddin Main Terminal
  MALANG: [-7.937223, 112.711652], // Abdul Rachman Saleh Terminal
  MANADO: [1.543552, 124.922584], // Sam Ratulangi Terminal
  MEDAN: [3.636321, 98.879898], // Kualanamu Main Terminal
  MERAUKE: [-8.519261, 140.41512], // Mopah Terminal
  NATUNA: [3.920059, 108.385601], // Ranai Terminal
  PADANG: [-0.785521, 100.285332], // Minangkabau (BIM) Terminal
  PALANGKARAYA: [-2.231626, 113.948413], // Tjilik Riwut Terminal
  PALEMBANG: [-2.895464, 104.704617], // Sultan Mahmud Badaruddin II Terminal
  PALU: [-0.91857, 119.906312], // Mutiara SIS Al-Jufri Terminal
  PANGKALANBUN: [-2.704117, 111.669187], // Iskandar Terminal
  PEKANBARU: [0.464275, 101.44784], // Sultan Syarif Kasim II Terminal
  PONTIANAK: [-0.147249, 109.404825], // Supadio Terminal
  SEMARANG: [-6.966332, 110.37483], // Jenderal Ahmad Yani Terminal
  SENTANI: [-2.570245, 140.512906], // Sentani Main Terminal
  SIBORONGBORONG: [2.262512, 98.987607], // Silangit Terminal
  SURABAYA: [-7.374999, 112.795299], // Juanda Terminal 1
  "TANJUNG PANDAN": [-2.753897, 107.753145], // H.A.S. Hanandjoeddin Terminal
  TARAKAN: [3.324065, 117.567942], // Juwata Terminal
  TIMIKA: [-4.530099, 136.881654], // Mozes Kilangin Terminal
  WAINGAPU: [-9.66905, 120.299105], // Umbu Mehang Kunda Terminal
  YOGYAKARTA: [-7.785917, 110.434325], // Adisutjipto Terminal
};
