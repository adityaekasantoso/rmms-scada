export type MatrixColKey = "ILS" | "DME" | "DVOR" | "VHF1" | "VHF2" | "RADAR";

/**
 * Per-site equipment brand distribution matching the DGCA RMMS reference PDF.
 * Sites with multiple units in the same column (e.g., 2x ILS at Makassar, Palembang, Cengkareng)
 * list multiple entries in order.
 */
export const PDF_SITE_BRANDS: Record<string, Partial<Record<MatrixColKey, string[]>>> = {
  MAKASSAR: {
    ILS: ["SELEX", "SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  AMBON: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  SURABAYA: {
    ILS: ["MOPIENS"],
    DME: ["INTERSCAN"],
    DVOR: ["INTERSCAN"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  SEMARANG: {
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  BANJARMASIN: {
    ILS: ["AMS"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  BALIKPAPAN: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  PALEMBANG: {
    ILS: ["MOPIENS", "SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["ELDIS"],
  },
  MERAUKE: {
    DME: ["MOPIENS"],
    DVOR: ["MOPIENS"],
    VHF1: ["R&S"],
    VHF2: ["R&S"],
    RADAR: ["THALES"],
  },
  PALU: {
    RADAR: ["THALES"],
  },
  BANDAACEH: {
    ILS: ["THALES"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["THALES"],
  },
  WAINGAPU: {
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["SELEX"],
  },
  PANGKALANBUN: {
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["NRPL"],
  },
  CENGKARENG: {
    ILS: ["SELEX", "SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
    RADAR: ["THALES"],
  },
  SENTANI: {
    ILS: ["THALES"],
  },
  MEDAN: {
    ILS: ["THALES"],
    DME: ["THALES"],
    DVOR: ["THALES"],
    VHF1: ["BECKER"],
    VHF2: ["BECKER"],
  },
  SIBORONGBORONG: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["BECKER"],
    VHF2: ["BECKER"],
  },
  PEKANBARU: {
    ILS: ["MOPIENS"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  BATAM: {
    ILS: ["NORMARC"],
    DME: ["FERNAU"],
    DVOR: ["INDRA"],
    VHF1: ["JOTRON"],
    VHF2: ["JOTRON"],
  },
  NATUNA: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["JOTRON"],
    VHF2: ["JOTRON"],
  },
  PADANG: {
    DME: ["INTERSCAN"],
    DVOR: ["INTERSCAN"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  JAMBI: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  BENGKULU: {
    ILS: ["NORMARC"],
    DME: ["INTERSCAN"],
    DVOR: ["INDRA"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  "TANJUNG PANDAN": {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  HALIM: {
    ILS: ["SELEX"],
    DME: ["MOPIENS"],
    DVOR: ["MOPIENS"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  KERTAJATI: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  PONTIANAK: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["OTE"],
    VHF2: ["OTE"],
  },
  YOGYAKARTA: {
    ILS: ["NORMARC"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["SURA"],
    VHF2: ["PAE"],
  },
  "KULON PROGO": {
    ILS: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  MALANG: {
    ILS: ["SELEX"],
    DME: ["MOPIENS"],
    DVOR: ["MOPIENS"],
    VHF1: ["R&S"],
    VHF2: ["R&S"],
  },
  PALANGKARAYA: {
    ILS: ["AMS (SELEX)"],
    DME: ["SELEX"],
    DVOR: ["AWA"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  TARAKAN: {
    ILS: ["NORMARC"],
    DME: ["MOPIENS"],
    DVOR: ["MOPIENS"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  DENPASAR: {
    ILS: ["MOPIENS"],
    DME: ["MOPIENS"],
    DVOR: ["MOPIENS"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  LOMBOK: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["R&S"],
    VHF2: ["R&S"],
  },
  KENDARI: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  BIAK: {
    ILS: ["SELEX"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  TIMIKA: {
    ILS: ["NORMARC"],
    VHF1: ["PAE"],
    VHF2: ["PAE"],
  },
  "BANDAR LAMPUNG": {
    DME: ["SELEX"],
    DVOR: ["SELEX"],
  },
  MANADO: {
    ILS: ["MOPIENS"],
    DME: ["SELEX"],
    DVOR: ["SELEX"],
  },
};

export interface PdfEndpoint {
  ip: string;
  port: string;
}

export interface PdfSiteNetwork {
  gatewayIp: string;
  units: Partial<Record<MatrixColKey, PdfEndpoint[]>>;
}

/**
 * Exact Gateway IP and per-equipment IP & Port from the DGCA RMMS reference PDF.
 */
export const PDF_SITE_NETWORKS: Record<string, PdfSiteNetwork> = {
  MAKASSAR: {
    gatewayIp: "10.20.1.1",
    units: {
      ILS: [
        { ip: "10.20.1.23", port: "15467" },
        { ip: "10.20.41.73", port: "502" },
      ],
      DME: [{ ip: "10.20.1.23", port: "15467" }],
      DVOR: [{ ip: "10.20.1.23", port: "15467" }],
      VHF1: [{ ip: "10.20.1.93", port: "16161" }],
      VHF2: [{ ip: "10.20.1.93", port: "16166" }],
      RADAR: [{ ip: "10.20.1.16", port: "161" }],
    },
  },
  AMBON: {
    gatewayIp: "10.20.2.1",
    units: {
      ILS: [{ ip: "10.20.2.23", port: "15468" }],
      DME: [{ ip: "10.20.2.23", port: "15468" }],
      DVOR: [{ ip: "10.20.2.23", port: "15468" }],
      VHF1: [{ ip: "10.20.2.93", port: "16195" }],
      VHF2: [{ ip: "10.20.2.93", port: "16196" }],
      RADAR: [{ ip: "10.20.44.16", port: "161" }],
    },
  },
  SURABAYA: {
    gatewayIp: "10.20.3.1",
    units: {
      ILS: [{ ip: "10.20.3.26", port: "16195" }],
      DME: [{ ip: "10.20.3.73", port: "502" }],
      DVOR: [{ ip: "10.20.3.73", port: "502" }],
      VHF1: [{ ip: "10.20.3.105", port: "161" }],
      VHF2: [{ ip: "10.20.3.106", port: "161" }],
      RADAR: [{ ip: "10.20.3.16", port: "161" }],
    },
  },
  SEMARANG: {
    gatewayIp: "10.20.4.1",
    units: {
      DME: [{ ip: "10.20.4.73", port: "15467" }],
      DVOR: [{ ip: "10.20.3.73", port: "502" }],
      VHF1: [{ ip: "10.20.4.93", port: "16204" }],
      VHF2: [{ ip: "10.20.4.93", port: "16205" }],
      RADAR: [{ ip: "10.20.4.16", port: "161" }],
    },
  },
  BANJARMASIN: {
    gatewayIp: "10.20.5.1",
    units: {
      ILS: [{ ip: "10.20.5.23", port: "4001" }],
      DME: [{ ip: "10.20.5.73", port: "15467" }],
      DVOR: [{ ip: "10.20.5.73", port: "15467" }],
      VHF1: [{ ip: "10.20.5.93", port: "161" }],
      VHF2: [{ ip: "10.20.5.94", port: "161" }],
      RADAR: [{ ip: "10.20.5.16", port: "161" }],
    },
  },
  BALIKPAPAN: {
    gatewayIp: "10.20.6.1",
    units: {
      ILS: [{ ip: "10.20.6.23", port: "15467" }],
      DME: [{ ip: "10.20.6.23", port: "15467" }],
      DVOR: [{ ip: "10.20.6.23", port: "15467" }],
      VHF1: [{ ip: "10.20.6.98", port: "16193" }],
      VHF2: [{ ip: "10.20.6.98", port: "16195" }],
      RADAR: [{ ip: "10.20.6.16", port: "161" }],
    },
  },
  PALEMBANG: {
    gatewayIp: "10.20.7.1",
    units: {
      ILS: [
        { ip: "192.168.2.212", port: "38317" },
        { ip: "10.20.7.23", port: "15467" },
      ],
      DME: [{ ip: "10.20.7.23", port: "15467" }],
      DVOR: [{ ip: "10.20.7.23", port: "15467" }],
      VHF1: [{ ip: "10.20.7.105", port: "161" }],
      VHF2: [{ ip: "10.20.7.104", port: "161" }],
      RADAR: [{ ip: "10.20.7.16", port: "161" }],
    },
  },
  MERAUKE: {
    gatewayIp: "10.20.8.1",
    units: {
      DME: [{ ip: "10.20.8.75", port: "38318" }],
      DVOR: [{ ip: "10.20.8.75", port: "38317" }],
      VHF1: [{ ip: "10.20.8.103", port: "161" }],
      VHF2: [{ ip: "10.20.8.104", port: "161" }],
      RADAR: [{ ip: "10.20.8.17", port: "16111" }],
    },
  },
  PALU: {
    gatewayIp: "10.20.9.1",
    units: {
      RADAR: [{ ip: "10.20.9.17", port: "16111" }],
    },
  },
  BANDAACEH: {
    gatewayIp: "10.20.10.1",
    units: {
      ILS: [{ ip: "10.20.10.82", port: "50160" }],
      VHF1: [{ ip: "10.20.10.93", port: "161" }],
      VHF2: [{ ip: "10.20.10.94", port: "161" }],
      RADAR: [{ ip: "10.20.10.19", port: "16111" }],
    },
  },
  WAINGAPU: {
    gatewayIp: "10.20.11.1",
    units: {
      DME: [{ ip: "10.20.11.74", port: "15467" }],
      DVOR: [{ ip: "10.20.11.74", port: "15467" }],
      VHF1: [{ ip: "10.20.45.93", port: "16193" }],
      VHF2: [{ ip: "10.20.45.93", port: "16196" }],
      RADAR: [{ ip: "10.20.11.16", port: "161" }],
    },
  },
  PANGKALANBUN: {
    gatewayIp: "10.20.12.1",
    units: {
      DME: [{ ip: "10.20.12.73", port: "15467" }],
      DVOR: [{ ip: "10.20.12.73", port: "15467" }],
      VHF1: [{ ip: "10.20.12.93", port: "161" }],
      VHF2: [{ ip: "10.20.12.94", port: "161" }],
      RADAR: [{ ip: "10.20.12.17", port: "16111" }],
    },
  },
  CENGKARENG: {
    gatewayIp: "10.20.13.1",
    units: {
      ILS: [
        { ip: "10.20.13.24", port: "15467" },
        { ip: "10.20.13.25", port: "15467" },
      ],
      DME: [{ ip: "10.20.13.73", port: "502" }],
      DVOR: [{ ip: "10.20.13.73", port: "502" }],
      VHF1: [{ ip: "10.20.13.103", port: "4001" }],
      VHF2: [{ ip: "10.20.13.104", port: "4001" }],
      RADAR: [{ ip: "10.20.13.16", port: "161" }],
    },
  },
  SENTANI: {
    gatewayIp: "10.20.14.1",
    units: {
      ILS: [{ ip: "10.20.0.104", port: "5010" }],
    },
  },
  MEDAN: {
    gatewayIp: "10.20.15.1",
    units: {
      ILS: [{ ip: "10.20.15.32", port: "4001" }],
      DME: [{ ip: "10.20.15.73", port: "4001" }],
      DVOR: [{ ip: "10.20.15.73", port: "4001" }],
      VHF1: [{ ip: "10.20.15.105", port: "16111" }],
      VHF2: [{ ip: "10.20.15.103", port: "4001" }],
    },
  },
  SIBORONGBORONG: {
    gatewayIp: "10.20.16.1",
    units: {
      ILS: [{ ip: "10.20.16.29", port: "15471" }],
      DME: [{ ip: "10.20.16.29", port: "15470" }],
      DVOR: [{ ip: "10.20.16.53", port: "15460" }],
      VHF1: [{ ip: "10.20.16.95", port: "16113" }],
      VHF2: [{ ip: "10.20.16.95", port: "16112" }],
    },
  },
  PEKANBARU: {
    gatewayIp: "10.20.17.1",
    units: {
      ILS: [{ ip: "10.20.17.23", port: "38318" }],
      DME: [{ ip: "10.20.17.23", port: "15467" }],
      DVOR: [{ ip: "10.20.17.23", port: "15467" }],
      VHF1: [{ ip: "10.20.17.106", port: "4001" }],
      VHF2: [{ ip: "10.20.17.96", port: "161" }],
    },
  },
  BATAM: {
    gatewayIp: "10.20.18.1",
    units: {
      ILS: [{ ip: "10.20.18.27", port: "4001" }],
      DME: [{ ip: "10.20.46.53", port: "4001" }],
      DVOR: [{ ip: "10.20.46.74", port: "8011" }],
      VHF1: [{ ip: "10.20.18.136", port: "16111" }],
      VHF2: [{ ip: "10.20.18.136", port: "16121" }],
    },
  },
  NATUNA: {
    gatewayIp: "10.20.19.1",
    units: {
      ILS: [{ ip: "10.20.19.23", port: "15467" }],
      DME: [{ ip: "10.20.19.23", port: "15467" }],
      DVOR: [{ ip: "10.20.19.23", port: "15467" }],
      VHF1: [{ ip: "10.20.19.93", port: "16195" }],
      VHF2: [{ ip: "10.20.19.93", port: "16196" }],
    },
  },
  PADANG: {
    gatewayIp: "10.20.20.1",
    units: {
      DME: [{ ip: "10.20.20.73", port: "502" }],
      DVOR: [{ ip: "10.20.20.73", port: "502" }],
      VHF1: [{ ip: "10.20.20.105", port: "16114" }],
      VHF2: [{ ip: "10.20.20.105", port: "16111" }],
    },
  },
  JAMBI: {
    gatewayIp: "10.20.21.1",
    units: {
      ILS: [{ ip: "10.20.21.23", port: "15467" }],
      DME: [{ ip: "10.20.21.23", port: "15467" }],
      DVOR: [{ ip: "10.20.21.23", port: "15467" }],
      VHF1: [{ ip: "10.20.21.105", port: "4001" }],
      VHF2: [{ ip: "10.20.21.106", port: "4001" }],
    },
  },
  BENGKULU: {
    gatewayIp: "10.20.22.1",
    units: {
      ILS: [{ ip: "10.20.22.24", port: "4001" }],
      DME: [{ ip: "10.20.22.53", port: "502" }],
      DVOR: [{ ip: "10.20.22.73", port: "161" }],
      VHF1: [{ ip: "10.20.22.107", port: "16123" }],
      VHF2: [{ ip: "10.20.22.107", port: "16124" }],
    },
  },
  "TANJUNG PANDAN": {
    gatewayIp: "10.20.23.1",
    units: {
      ILS: [{ ip: "10.20.23.23", port: "15467" }],
      DME: [{ ip: "10.20.23.23", port: "15467" }],
      DVOR: [{ ip: "10.20.23.23", port: "15467" }],
      VHF1: [{ ip: "10.20.23.105", port: "161" }],
      VHF2: [{ ip: "10.20.23.106", port: "161" }],
    },
  },
  HALIM: {
    gatewayIp: "10.20.24.1",
    units: {
      ILS: [{ ip: "10.20.24.23", port: "15467" }],
      DME: [{ ip: "10.20.24.23", port: "58010" }],
      DVOR: [{ ip: "10.20.24.25", port: "16194" }],
      VHF1: [{ ip: "10.20.24.23", port: "16195" }],
      VHF2: [{ ip: "10.20.24.23", port: "16196" }],
    },
  },
  KERTAJATI: {
    gatewayIp: "10.20.25.1",
    units: {
      ILS: [{ ip: "10.20.25.23", port: "15467" }],
      DME: [{ ip: "10.20.25.23", port: "15467" }],
      DVOR: [{ ip: "10.20.25.23", port: "15467" }],
      VHF1: [{ ip: "10.20.25.99", port: "16195" }],
      VHF2: [{ ip: "10.20.25.99", port: "16196" }],
    },
  },
  PONTIANAK: {
    gatewayIp: "10.20.26.1",
    units: {
      ILS: [{ ip: "10.20.26.23", port: "15467" }],
      DME: [{ ip: "10.20.26.23", port: "15467" }],
      DVOR: [{ ip: "10.20.26.23", port: "15467" }],
      VHF1: [{ ip: "10.20.26.99", port: "16195" }],
      VHF2: [{ ip: "10.20.26.99", port: "16196" }],
    },
  },
  YOGYAKARTA: {
    gatewayIp: "10.20.27.1",
    units: {
      ILS: [{ ip: "10.20.27.23", port: "4001" }],
      DME: [{ ip: "10.20.27.73", port: "15467" }],
      DVOR: [{ ip: "10.20.27.73", port: "15467" }],
      VHF1: [{ ip: "10.20.27.103", port: "4001" }],
      VHF2: [{ ip: "10.20.27.104", port: "4001" }],
    },
  },
  "KULON PROGO": {
    gatewayIp: "10.20.28.1",
    units: {
      ILS: [{ ip: "10.20.28.23", port: "15467" }],
      VHF1: [{ ip: "10.20.28.99", port: "16121" }],
      VHF2: [{ ip: "10.20.28.99", port: "16122" }],
    },
  },
  MALANG: {
    gatewayIp: "10.20.29.1",
    units: {
      ILS: [{ ip: "10.20.29.23", port: "4001" }],
      DME: [{ ip: "10.20.29.35", port: "4001" }],
      DVOR: [{ ip: "10.20.29.37", port: "4001" }],
      VHF1: [{ ip: "10.20.29.95", port: "161" }],
      VHF2: [{ ip: "10.20.29.105", port: "161" }],
    },
  },
  PALANGKARAYA: {
    gatewayIp: "10.20.30.1",
    units: {
      ILS: [{ ip: "10.20.30.24", port: "4001" }],
      DME: [{ ip: "10.20.30.54", port: "15467" }],
      DVOR: [{ ip: "10.20.30.73", port: "502" }],
      VHF1: [{ ip: "10.20.30.95", port: "161" }],
      VHF2: [{ ip: "10.20.30.96", port: "161" }],
    },
  },
  TARAKAN: {
    gatewayIp: "10.20.31.1",
    units: {
      ILS: [{ ip: "10.20.31.24", port: "4001" }],
      DME: [{ ip: "10.20.31.76", port: "16123" }],
      DVOR: [{ ip: "10.20.31.76", port: "16124" }],
      VHF1: [{ ip: "10.20.31.95", port: "161" }],
      VHF2: [{ ip: "10.20.31.96", port: "161" }],
    },
  },
  DENPASAR: {
    gatewayIp: "10.20.32.1",
    units: {
      ILS: [{ ip: "10.20.32.26", port: "16794" }],
      DME: [{ ip: "10.20.32.73", port: "502" }],
      DVOR: [{ ip: "10.20.32.74", port: "502" }],
      VHF1: [{ ip: "10.20.32.103", port: "161" }],
      VHF2: [{ ip: "10.20.32.104", port: "161" }],
    },
  },
  LOMBOK: {
    gatewayIp: "10.20.33.1",
    units: {
      ILS: [{ ip: "10.20.33.23", port: "15467" }],
      DME: [{ ip: "10.20.33.23", port: "15467" }],
      DVOR: [{ ip: "10.20.33.23", port: "15467" }],
      VHF1: [{ ip: "10.20.33.103", port: "161" }],
      VHF2: [{ ip: "10.20.33.104", port: "161" }],
    },
  },
  KENDARI: {
    gatewayIp: "10.20.34.1",
    units: {
      ILS: [{ ip: "10.20.34.23", port: "15467" }],
      DME: [{ ip: "10.20.34.23", port: "15467" }],
      DVOR: [{ ip: "10.20.34.23", port: "15467" }],
      VHF1: [{ ip: "10.20.34.104", port: "4001" }],
      VHF2: [{ ip: "10.20.34.105", port: "4001" }],
    },
  },
  BIAK: {
    gatewayIp: "10.20.35.1",
    units: {
      ILS: [{ ip: "10.20.35.23", port: "15467" }],
      DME: [{ ip: "10.20.35.23", port: "15468" }],
      DVOR: [{ ip: "10.20.35.23", port: "15468" }],
      VHF1: [{ ip: "10.20.35.103", port: "161" }],
      VHF2: [{ ip: "10.20.35.105", port: "161" }],
    },
  },
  TIMIKA: {
    gatewayIp: "10.20.36.1",
    units: {
      ILS: [{ ip: "10.20.36.25", port: "4001" }],
      VHF1: [{ ip: "10.20.36.120", port: "161" }],
      VHF2: [{ ip: "10.20.36.121", port: "161" }],
    },
  },
  "BANDAR LAMPUNG": {
    gatewayIp: "10.20.37.1",
    units: {
      DME: [{ ip: "10.20.37.73", port: "15467" }],
      DVOR: [{ ip: "10.20.37.73", port: "15467" }],
    },
  },
  MANADO: {
    gatewayIp: "10.20.38.1",
    units: {
      ILS: [{ ip: "10.20.38.23", port: "38317" }],
      DME: [{ ip: "10.20.38.73", port: "15467" }],
      DVOR: [{ ip: "10.20.38.73", port: "15467" }],
    },
  },
};

const BRAND_DISPLAY_MAP: Record<string, string> = {
  SELEX: "Selex",
  THALES: "Thales",
  MOPIENS: "Mopiens",
  INTERSCAN: "Interscan",
  ELDIS: "Eldis",
  BECKER: "Becker",
  NORMARC: "Normarc",
  FERNAU: "Fernau",
  INDRA: "Indra",
  JOTRON: "Jotron",
  PAE: "PAE",
  AMS: "AMS",
  "R&S": "R&S",
  NRPL: "NRPL",
  OTE: "OTE",
  AWA: "AWA",
};

/**
 * Formats an uppercase PDF brand token into its canonical display name.
 */
export function formatPdfBrandName(rawBrand: string): string {
  const upper = rawBrand.trim().toUpperCase();
  return BRAND_DISPLAY_MAP[upper] ?? rawBrand.trim();
}

/**
 * Maps an equipment name (e.g. "DVOR", "GP 2", "RX", "TX2", "RADAR") to a Data Monitoring column key.
 */
export function equipmentNameToMatrixCol(eqName: string): MatrixColKey | null {
  const upper = eqName.trim().toUpperCase();
  if (upper.startsWith("GP") || upper.startsWith("LLZ") || upper.startsWith("ILS")) {
    return "ILS";
  }
  if (upper.startsWith("DME")) return "DME";
  if (upper.startsWith("DVOR")) return "DVOR";
  if (upper.startsWith("RADAR") || upper.includes("MSSR") || upper.includes("PSR")) {
    return "RADAR";
  }
  if (upper.startsWith("RX") || upper.startsWith("TX") || upper.startsWith("VHF")) {
    return upper.includes("2") ? "VHF2" : "VHF1";
  }
  return null;
}

function resolveColLookup<T>(
  record: Partial<Record<MatrixColKey, T[]>> | undefined,
  col: MatrixColKey,
  eqName: string,
): T | null {
  if (!record) return null;
  const list =
    record[col] ??
    (col === "VHF1" ? record.VHF2 : col === "VHF2" ? record.VHF1 : undefined);
  if (!list || list.length === 0) return null;
  const unitIdx = eqName.includes("2") && list.length > 1 ? 1 : 0;
  return list[unitIdx] ?? list[0] ?? null;
}

/**
 * Returns the canonical PDF brand for a given site and equipment name, if defined.
 */
export function getPdfEquipmentBrand(siteCode: string, eqName: string): string | null {
  const col = equipmentNameToMatrixCol(eqName);
  if (!col) return null;
  const raw = resolveColLookup(PDF_SITE_BRANDS[siteCode.trim().toUpperCase()], col, eqName);
  return raw ? formatPdfBrandName(raw) : null;
}

/**
 * Returns the PDF IP/Port endpoint for a given site and equipment name, if defined.
 */
export function getPdfEquipmentEndpoint(siteCode: string, eqName: string): PdfEndpoint | null {
  const col = equipmentNameToMatrixCol(eqName);
  if (!col) return null;
  return resolveColLookup(PDF_SITE_NETWORKS[siteCode.trim().toUpperCase()]?.units, col, eqName);
}
