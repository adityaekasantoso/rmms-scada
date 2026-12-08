import type { EquipmentRow, SiteRecord } from "@/src/data/rmmsData";
import {
  EXCEL_EQUIPMENT_SPECS,
  type ExcelDomain,
  type ExcelParamType,
  type ExcelRawParamSpec,
} from "@/src/data/equipmentParameterData";

export type ExcelTone = "normal" | "warning" | "alarm" | "standby" | "off" | "neutral";

export interface ExcelResolvedParam {
  group: string;
  label: string;
  tipe: ExcelParamType;
  value: string;
  unit: string;
  tone: ExcelTone;
}

export interface ExcelResolvedGroup {
  bab: string;
  params: ExcelResolvedParam[];
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function normalizeExcelVendor(domain: ExcelDomain, vendorLabel: string): string {
  const upper = vendorLabel.trim().toUpperCase();

  if (domain === "SUR") {
    if (upper.includes("ELDIS")) return "ELDIS";
    if (upper.includes("THALES")) return "THALES";
    if (upper.includes("NRPL")) return "NRPL";
    if (upper.includes("SELEX") || upper.includes("AMS")) return "SELEX";
    return "SELEX";
  }

  if (domain === "NAV") {
    if (upper === "AMS" || upper.includes("AMS (SELEX)")) return "AMS (SELEX)";
    if (upper.includes("SELEX")) return "SELEX";
    if (upper.includes("MOPIENS")) return "MOPIENS";
    if (upper.includes("INTERSCAN")) return "INTERSCAN";
    if (upper.includes("THALES")) return "THALES";
    if (upper.includes("NORMARC")) return "NORMARC";
    if (upper.includes("FERNAU")) return "FERNAU";
    if (upper.includes("INDRA")) return "INDRA";
    if (upper.includes("AWA")) return "AWA";
    return "SELEX";
  }

  // COM domain
  if (upper.includes("R&S") || upper.includes("ROHDE")) return "R&S";
  if (upper.includes("BECKER")) return "BECKER";
  if (upper.includes("JOTRON")) return "JOTRON";
  if (upper.includes("OTE")) return "OTE";
  // SURA & PAE use standard VHF parameter profile
  return "PAE";
}

function selectBabsForEquipment(
  domain: ExcelDomain,
  excelVendor: string,
  category: string,
  eqName: string,
  availableBabs: string[]
): string[] {
  const upperEq = eqName.toUpperCase();

  if (domain === "SUR") {
    return availableBabs;
  }

  if (domain === "NAV") {
    if (
      category === "ILS" ||
      category === "GP" ||
      category === "LLZ" ||
      /\b(ILS|LLZ|GP)\b/.test(upperEq)
    ) {
      const matched = availableBabs.filter((b) => /(ILS|LLZ|GP)/i.test(b));
      if (matched.length > 0) return matched;
    }
    if (category === "DME" || upperEq.includes("DME")) {
      const matched = availableBabs.filter((b) => /DME/i.test(b));
      if (matched.length > 0) return matched;
    }
    if (category === "DVOR" || upperEq.includes("DVOR")) {
      const matched = availableBabs.filter((b) => /DVOR/i.test(b));
      if (matched.length > 0) {
        if (matched.length > 1 && /[_\s-]?2\b/.test(upperEq)) {
          const two = matched.filter((b) => /2\b/.test(b));
          if (two.length > 0) return two;
        }
        if (matched.length > 1 && /[_\s-]?1\b/.test(upperEq)) {
          const one = matched.filter((b) => /1\b/.test(b));
          if (one.length > 0) return one;
        }
        return [matched[0]];
      }
    }
    return availableBabs.slice(0, 1);
  }

  // COM domain: select VHF 1 vs VHF 2 cleanly
  const isUnit2 = /(VHF|TX|RX)[_\s-]?2\b/i.test(upperEq) || upperEq.endsWith("2");
  if (isUnit2 && availableBabs.includes("VHF 2")) return ["VHF 2"];
  if (availableBabs.includes("VHF 1")) return ["VHF 1"];
  return availableBabs.slice(0, 1);
}

const FAULT_FLAG_RE =
  /\b(alarm|alert|overload|bypass|override|inhibit|error|fail|fault|fire|intrusion|emergency|disagree|shutdown|on battery|battery|local control|ptt mute|dup\.address|maint|maintenance|interlock|write protect|vswr high|block)\b/i;

const STANDBY_CONTEXT_RE = /\b(tx\s*2|txp\s*2|mssr\s*b|mssr\s*2|mmsr\s*2|ssr\s*b|channel\s*b|mrp\s*2|mrp2|mrp\s*-\s*2|monitor\s*2|cpu\s*2|scs control b|motor\s*2|video\s*b|input\s*(bpn|bjm))\b/i;

function splitDigitalOptions(raw: string): string[] {
  return raw
    .replace(/\([^)]*\)/g, "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function findOption(options: string[], candidates: string[]): string | undefined {
  for (const cand of candidates) {
    const found = options.find((opt) => opt.toLowerCase() === cand.toLowerCase());
    if (found) return found;
  }
  for (const cand of candidates) {
    const found = options.find((opt) => opt.toLowerCase().includes(cand.toLowerCase()));
    if (found) return found;
  }
  return undefined;
}

function resolveDigitalParam(
  spec: ExcelRawParamSpec,
  bab: string,
  effectiveStatus: EquipmentRow["status"],
  seed: number
): { value: string; tone: ExcelTone } {
  const options = splitDigitalOptions(spec.rawValue);
  if (options.length === 0) {
    return { value: effectiveStatus === "NORMAL" ? "Ok" : effectiveStatus, tone: "neutral" };
  }

  const fullContext = `${bab} ${spec.group} ${spec.label}`;
  const lowerLabel = spec.label.toLowerCase();
  const isStandbyChannel = STANDBY_CONTEXT_RE.test(fullContext);
  const isFaultFlag = FAULT_FLAG_RE.test(lowerLabel);

  // Explicit equipment OFF state
  if (effectiveStatus === "OFF") {
    const offOpt = findOption(options, ["Off", "Disconnected", "Disabled", "Open", "Blank"]);
    return { value: offOpt ?? "-", tone: "off" };
  }

  // Dual / Single redundancy mode
  if (findOption(options, ["Dual"]) && findOption(options, ["Single"])) {
    const isDegraded = effectiveStatus === "WARNING" || effectiveStatus === "ALARM";
    return {
      value: isDegraded ? findOption(options, ["Single"])! : findOption(options, ["Dual"])!,
      tone: isDegraded ? "warning" : "normal",
    };
  }

  // Main / Standby role indicators
  if (findOption(options, ["Main"]) && findOption(options, ["Standby"])) {
    if (effectiveStatus === "ALARM" && !isStandbyChannel) {
      const offOrDis = findOption(options, ["Disconnected", "Off", "Standby"]);
      return { value: offOrDis ?? "Standby", tone: "alarm" };
    }
    const useStandby =
      effectiveStatus === "STANDBY" ? !isStandbyChannel : isStandbyChannel;
    return {
      value: useStandby ? findOption(options, ["Standby"])! : findOption(options, ["Main"])!,
      tone: useStandby ? "standby" : "normal",
    };
  }

  // Aerial / Load / Transmitting / Off
  if (findOption(options, ["Aerial"]) && findOption(options, ["Load"])) {
    const isAerial =
      effectiveStatus === "STANDBY" ? isStandbyChannel : !isStandbyChannel;
    if (effectiveStatus === "ALARM" && !isStandbyChannel) {
      return { value: findOption(options, ["Fault", "Load", "Disconnected"])!, tone: "alarm" };
    }
    return {
      value: isAerial ? findOption(options, ["Aerial"])! : findOption(options, ["Load"])!,
      tone: isAerial ? "normal" : "standby",
    };
  }

  if (findOption(options, ["Transmitting"])) {
    if (effectiveStatus === "ALARM" && !isStandbyChannel) {
      return { value: findOption(options, ["Off", "Fault"]) ?? "Off", tone: "alarm" };
    }
    const txActive = effectiveStatus === "STANDBY" ? isStandbyChannel : !isStandbyChannel;
    return {
      value: txActive ? findOption(options, ["Transmitting"])! : findOption(options, ["Off"]) ?? "Off",
      tone: txActive ? "normal" : "standby",
    };
  }

  // Alarm/Warning conditions on primary equipment channels
  if (effectiveStatus === "ALARM") {
    const shouldTriggerFault =
      isFaultFlag ||
      /\b(status|main|rf|transmitter|receiver|vswr|power|bearing|monitor)\b/i.test(lowerLabel);
    if (shouldTriggerFault && (!isStandbyChannel || seed % 3 === 0)) {
      const bad = findOption(options, [
        "Alarm",
        "Error",
        "Fail",
        "Failed",
        "Fault",
        "On",
        "Bypass",
        "Single",
        "Disconnected",
      ]);
      if (bad) return { value: bad, tone: "alarm" };
    }
  }

  if (effectiveStatus === "WARNING") {
    const isWarnTarget =
      /\b(status|main|warning|maint|vswr|quality|temp|battery|overload)\b/i.test(lowerLabel);
    if (isWarnTarget && !isStandbyChannel) {
      const warn = findOption(options, [
        "Warning",
        "Maintenance",
        "Single",
        "Standby",
        "Low",
        "Local",
      ]);
      if (warn) return { value: warn, tone: "warning" };
    }
  }

  // Healthy default selection
  if (isFaultFlag) {
    // Wait: for "Normal AC Power" / "Mains OK", it's positive even though "Battery"/"Mains" might appear
    const positiveNormal =
      /normal ac|mains ok|battery charge|auto backup/i.test(lowerLabel);
    if (!positiveNormal) {
      const healthyOff = findOption(options, [
        "Normal",
        "Ok",
        "No",
        "Off",
        "None",
        "False",
        "Closed",
      ]);
      if (healthyOff) return { value: healthyOff, tone: "normal" };
    }
  }

  // Check if standby unit should read Standby/Off when valid
  if (isStandbyChannel && findOption(options, ["Standby"])) {
    return { value: findOption(options, ["Standby"])!, tone: "standby" };
  }

  // Special pairs
  if (lowerLabel === "local/remote" || lowerLabel === "control" || lowerLabel === "antenna" || lowerLabel === "ancillaries") {
    const rem = findOption(options, ["Remote", "Auto"]);
    if (rem) return { value: rem, tone: "normal" };
  }

  if (lowerLabel.includes("tx 1") || lowerLabel.includes("tx 2")) {
    const isTwo = lowerLabel.includes("tx 2");
    const wantOn = effectiveStatus === "STANDBY" ? isTwo : !isTwo;
    const picked = wantOn
      ? findOption(options, ["On", "Main", "Normal", "Ok"])
      : findOption(options, ["Off", "Standby", "Load"]);
    if (picked) return { value: picked, tone: wantOn ? "normal" : "standby" };
  }

  const healthy = findOption(options, [
    "Normal",
    "Ok",
    "Operational",
    "Connected",
    "On",
    "Active",
    "Closed",
    "Yes",
    "Good",
    "Input OK",
    "Output OK",
    "Remote",
    "Dual",
    "Single Channel",
    "Main",
  ]);
  if (healthy) return { value: healthy, tone: "normal" };

  return { value: options[0], tone: "normal" };
}

function normalizeDisplayBab(
  domain: ExcelDomain,
  category: string,
  bab: string
): string {
  if (domain === "NAV") {
    if (category === "DVOR") {
      if (/\b2\b/.test(bab)) return "DVOR 2";
      if (/\b1\b/.test(bab)) return "DVOR 1";
      return "DVOR";
    }
    if (category === "DME") return "DME";
    if (category === "GP") return "GP";
    if (category === "LLZ") return "LLZ";
  }
  return bab;
}

function resolveEmptyAnalogDefault(
  spec: ExcelRawParamSpec,
  category: string,
  seed: number
): { value: string; unit: string } {
  const ctx = `${spec.group} ${spec.label}`.toLowerCase();
  const delta = (seed % 5) - 2;

  if (ctx.includes("frequency")) {
    if (ctx.includes("carrier freq") && ctx.includes("err")) {
      return { value: (delta * 0.001).toFixed(3), unit: spec.unit || "%" };
    }
    if (ctx.includes("subcarrier fm freq")) return { value: "9960.0", unit: spec.unit || "Hz" };
    if (ctx.includes("sideband fm freq") || ctx.includes("ref am freq")) {
      return { value: "30.0", unit: spec.unit || "Hz" };
    }
    if (ctx.includes("usb")) return { value: "+9960", unit: spec.unit || "Hz" };
    if (ctx.includes("lsb")) return { value: "-9960", unit: spec.unit || "Hz" };
    if (category === "GP") return { value: (333.8 + delta * 0.15).toFixed(2), unit: spec.unit || "MHz" };
    if (category === "LLZ") return { value: (109.9 + delta * 0.2).toFixed(2), unit: spec.unit || "MHz" };
    if (category === "DVOR") return { value: (114.2 + delta * 0.2).toFixed(2), unit: spec.unit || "MHz" };
    if (category === "DME") return { value: String(1061 + delta * 2), unit: spec.unit || "MHz" };
  }

  if (ctx.includes("ddm")) {
    const val = ctx.includes("clearance") ? 0.175 : ctx.includes("displ") ? 0.087 : 0.002 + Math.abs(delta) * 0.001;
    return { value: val.toFixed(3), unit: spec.unit || "DDM" };
  }
  if (ctx.includes("sdm")) {
    const nom = category === "GP" ? 80.0 : 40.0;
    return { value: (nom + delta * 0.1).toFixed(1), unit: spec.unit || "%" };
  }
  if (ctx.includes(" rf")) return { value: (98.4 + delta * 0.2).toFixed(1), unit: spec.unit || "%" };

  if (ctx.includes("system delay") || ctx.includes("reply delay")) {
    return { value: (50.0 + delta * 0.05).toFixed(2), unit: spec.unit || "µs" };
  }
  if (ctx.includes("reply diff")) return { value: (0.04 + Math.abs(delta) * 0.01).toFixed(2), unit: spec.unit || "µs" };
  if (ctx.includes("pulse spacing") || ctx.includes("reply spacing")) return { value: "12.0", unit: spec.unit || "µs" };
  if (ctx.includes("pulse duration") || ctx.includes("pulse width")) return { value: "3.5", unit: spec.unit || "µs" };
  if (ctx.includes("rise time")) return { value: "2.2", unit: spec.unit || "µs" };
  if (ctx.includes("decay time") || ctx.includes("fall time")) return { value: "2.5", unit: spec.unit || "µs" };
  if (ctx.includes("forward peak power") || ctx.includes("tx power") || ctx.includes("forward power")) {
    if (category === "DME") return { value: "1000", unit: spec.unit || "W" };
    return { value: "100", unit: spec.unit || "W" };
  }
  if (ctx.includes("output power")) return { value: "100", unit: spec.unit || "W" };
  if (ctx.includes("reverse power")) return { value: "1.2", unit: spec.unit || "W" };
  if (ctx.includes("reply efficiency") || ctx.includes("decode rate")) {
    return { value: (98.5 + delta * 0.2).toFixed(1), unit: spec.unit || "%" };
  }
  if (ctx.includes("pulse pair rate") || spec.label.toLowerCase() === "pulses") {
    return { value: String(2700 + delta * 25), unit: spec.unit || "pp/s" };
  }
  if (ctx.includes("28 v")) return { value: (28.0 + delta * 0.1).toFixed(1), unit: spec.unit || "Volt" };
  if (ctx.includes("vswr")) return { value: (1.15 + Math.abs(delta) * 0.02).toFixed(2), unit: spec.unit };
  if (ctx.includes("control profile")) return { value: "100", unit: spec.unit || "%" };
  if (ctx.includes("pulse shape")) return { value: "0.98", unit: spec.unit };

  if (ctx.includes("bearing absolute")) return { value: (180.0 + delta * 0.1).toFixed(1), unit: spec.unit || "°" };
  if (ctx.includes("bearing relative")) return { value: (0.1 + Math.abs(delta) * 0.1).toFixed(1), unit: spec.unit || "°" };
  if (ctx.includes("rf input level") || ctx.includes("carrier input level")) {
    return { value: (-42.0 + delta * 0.5).toFixed(1), unit: spec.unit || "dBm" };
  }
  if (ctx.includes("fm index")) return { value: "16.0", unit: spec.unit };
  if (ctx.includes("1020 hz")) return { value: "7.5", unit: spec.unit || "%" };
  if (ctx.includes("am") || ctx.includes("30 hz") || ctx.includes("9960 hz")) {
    const val = ctx.includes("unintended") ? 1.2 : 30.0 + delta * 0.1;
    return { value: val.toFixed(1), unit: spec.unit || "%" };
  }

  return { value: "0", unit: spec.unit };
}

function resolveAnalogParam(
  spec: ExcelRawParamSpec,
  site: SiteRecord,
  category: string,
  effectiveStatus: EquipmentRow["status"],
  seed: number
): { value: string; unit: string; tone: ExcelTone } {
  if (effectiveStatus === "OFF") {
    return { value: "-", unit: spec.unit, tone: "off" };
  }

  const lowerLabel = spec.label.toLowerCase();

  // Inject site VHF frequency for COM Frequency fields when valid
  if (lowerLabel === "frequency" && spec.unit.toLowerCase() === "mhz") {
    const freqMatch = site.freq.match(/1[123]\d\.\d{1,3}/);
    if (freqMatch) {
      return { value: freqMatch[0], unit: spec.unit, tone: "normal" };
    }
  }

  if (!spec.rawValue.trim()) {
    const fallback = resolveEmptyAnalogDefault(spec, category, seed);
    if (effectiveStatus === "ALARM" && /vswr|ddm/i.test(`${spec.group} ${spec.label}`)) {
      return { value: /vswr/i.test(lowerLabel) ? "2.45" : "0.190", unit: fallback.unit, tone: "alarm" };
    }
    if (effectiveStatus === "WARNING" && /vswr|ddm/i.test(`${spec.group} ${spec.label}`)) {
      return { value: /vswr/i.test(lowerLabel) ? "1.65" : "0.095", unit: fallback.unit, tone: "warning" };
    }
    return { value: fallback.value, unit: fallback.unit, tone: "normal" };
  }

  const rawNum = Number.parseFloat(spec.rawValue.replace(",", "."));
  if (!Number.isFinite(rawNum)) {
    return { value: spec.rawValue || "-", unit: spec.unit, tone: "neutral" };
  }

  if (effectiveStatus === "ALARM" && /vswr/i.test(lowerLabel)) {
    return { value: "2.45", unit: spec.unit, tone: "alarm" };
  }
  if (effectiveStatus === "WARNING" && /vswr/i.test(lowerLabel)) {
    return { value: "1.65", unit: spec.unit, tone: "warning" };
  }

  // Preserve exact zero/threshold defaults or add subtle deterministic telemetry jitter
  if (rawNum === 0) {
    if (lowerLabel.includes("cpu load")) {
      return { value: String(14 + (seed % 18)), unit: spec.unit, tone: "normal" };
    }
    return { value: spec.rawValue, unit: spec.unit, tone: "normal" };
  }

  const decimals = spec.rawValue.includes(".")
    ? spec.rawValue.split(".")[1]?.length ?? 1
    : 0;

  if (decimals > 0) {
    const jitter = ((seed % 5) - 2) * Math.pow(10, -decimals);
    const val = (rawNum + jitter).toFixed(decimals);
    return { value: val, unit: spec.unit, tone: "normal" };
  }

  return { value: spec.rawValue, unit: spec.unit, tone: "normal" };
}

function resolveStringParam(
  spec: ExcelRawParamSpec,
  site: SiteRecord,
  effectiveStatus: EquipmentRow["status"]
): { value: string; tone: ExcelTone } {
  if (effectiveStatus === "OFF") {
    return { value: "-", tone: "off" };
  }
  const lowerLabel = spec.label.toLowerCase();

  if (spec.rawValue.includes("MSSR Global Status")) {
    if (effectiveStatus === "ALARM") {
      return { value: "E:MSSR Global Status ALARM", tone: "alarm" };
    }
    if (effectiveStatus === "WARNING") {
      return { value: "W:MSSR Global Status WARNING", tone: "warning" };
    }
    return { value: "O:MSSR Global Status OK", tone: "normal" };
  }

  if (lowerLabel === "ssr active channel") {
    return {
      value: effectiveStatus === "STANDBY" ? "Channel B" : "Channel A",
      tone: effectiveStatus === "STANDBY" ? "standby" : "normal",
    };
  }

  if (lowerLabel === "location" && spec.rawValue.includes("ADC")) {
    return { value: `10, "${site.name.toUpperCase()} ADC MAIN"`, tone: "neutral" };
  }

  return { value: spec.rawValue || "-", tone: "neutral" };
}

export function resolveExcelParameterGroups(params: {
  site: SiteRecord;
  eq: EquipmentRow;
  category: string;
  vendorLabel: string;
  telemetryLive: boolean;
  effectiveStatus: EquipmentRow["status"];
  commsHealth: "Normal" | "Comms Failed" | "Uncoupled";
}): ExcelResolvedGroup[] {
  const { site, eq, category, vendorLabel, telemetryLive, effectiveStatus, commsHealth } = params;

  const domain: ExcelDomain | null =
    category === "RADAR"
      ? "SUR"
      : category === "ILS" ||
          category === "GP" ||
          category === "LLZ" ||
          category === "DME" ||
          category === "DVOR"
        ? "NAV"
        : category === "TX" || category === "RX" || category.startsWith("VHF")
          ? "COM"
          : null;

  // For equipment outside SUR/NAV/COM (e.g., ATIS/AMSC/VCCS if present)
  if (!domain) {
    const offline = !telemetryLive || commsHealth !== "Normal" || effectiveStatus === "OFF";
    return [
      {
        bab: "System Status",
        params: [
          {
            group: "",
            label: "Operational Status",
            tipe: "Digital",
            value: offline ? (effectiveStatus === "OFF" ? "Off" : "-") : effectiveStatus,
            unit: "",
            tone:
              effectiveStatus === "ALARM"
                ? "alarm"
                : effectiveStatus === "WARNING"
                  ? "warning"
                  : offline
                    ? "off"
                    : "normal",
          },
          {
            group: "",
            label: "Communication Link",
            tipe: "Digital",
            value: !telemetryLive || commsHealth !== "Normal" ? "Disconnected" : "Connected",
            unit: "",
            tone: !telemetryLive || commsHealth !== "Normal" ? "alarm" : "normal",
          },
        ],
      },
    ];
  }

  const excelVendor = normalizeExcelVendor(domain, vendorLabel);
  const vendorBabs = EXCEL_EQUIPMENT_SPECS[domain][excelVendor] ?? {};
  const availableBabs = Object.keys(vendorBabs);
  const selectedBabs = selectBabsForEquipment(domain, excelVendor, category, eq.name, availableBabs);

  const upperEq = eq.name.toUpperCase();
  const isTxOnly =
    category === "TX" ||
    category === "VHF_TX" ||
    (/\bTX\b/.test(upperEq) && !/\bRX\b/.test(upperEq) && !upperEq.includes("TRX"));
  const isRxOnly =
    category === "RX" ||
    category === "VHF_RX" ||
    (/\bRX\b/.test(upperEq) && !/\bTX\b/.test(upperEq) && !upperEq.includes("TRX"));
  const seed = hashSeed(`${site.code}:${eq.name}:${vendorLabel}`);
  const disconnected = !telemetryLive || commsHealth !== "Normal";

  return selectedBabs
    .map((bab): ExcelResolvedGroup => {
      const displayBab = normalizeDisplayBab(domain, category, bab);
      let specs = vendorBabs[bab] ?? [];
      if (domain === "COM") {
        if (isTxOnly) {
          specs = specs.filter((s) => s.group.startsWith("TX") || s.label.startsWith("TX"));
        } else if (isRxOnly) {
          specs = specs.filter((s) => s.group.startsWith("RX") || s.label.startsWith("RX"));
        }
      } else if (domain === "NAV" && category === "LLZ") {
        // Near Field telemetry belongs to Glide Path (GP), not Localizer (LLZ)
        specs = specs.filter((s) => !/near field/i.test(`${s.group} ${s.label}`));
      }

      const resolved: ExcelResolvedParam[] = specs.map((spec, idx) => {
        if (disconnected) {
          return {
            group: spec.group,
            label: spec.label,
            tipe: spec.tipe,
            value: "-",
            unit: spec.unit,
            tone: "off",
          };
        }

        const itemSeed = seed + idx * 17;
        if (spec.tipe === "Analog") {
          const analog = resolveAnalogParam(spec, site, category, effectiveStatus, itemSeed);
          return {
            group: spec.group,
            label: spec.label,
            tipe: spec.tipe,
            value: analog.value,
            unit: analog.unit,
            tone: analog.tone,
          };
        }

        const outcome =
          spec.tipe === "Digital"
            ? resolveDigitalParam(spec, bab, effectiveStatus, itemSeed)
            : resolveStringParam(spec, site, effectiveStatus);

        return {
          group: spec.group,
          label: spec.label,
          tipe: spec.tipe,
          value: outcome.value,
          unit: spec.unit,
          tone: outcome.tone,
        };
      });

      return { bab: displayBab, params: resolved };
    })
    .filter((g) => g.params.length > 0);
}
