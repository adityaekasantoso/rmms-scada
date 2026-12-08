// Auto-generated from List_Equipment.xlsx (Equipment sheet) - 1,112 parameter definitions.
export type ExcelDomain = "SUR" | "NAV" | "COM";
export type ExcelParamType = "Digital" | "Analog" | "String";

export interface ExcelRawParamSpec {
  group: string;
  label: string;
  tipe: ExcelParamType;
  rawValue: string;
  unit: string;
}

export const EXCEL_EQUIPMENT_SPECS: Record<
  ExcelDomain,
  Record<string, Record<string, ExcelRawParamSpec[]>>
> = {
  "SUR": {
    "ELDIS": {
      "Global Status": [
        {
          "group": "MSSR A",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Error, Warning",
          "unit": ""
        },
        {
          "group": "MSSR A",
          "label": "Status",
          "tipe": "String",
          "rawValue": "O:MSSR Global Status OK",
          "unit": ""
        },
        {
          "group": "MSSR B",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Error, Warning",
          "unit": ""
        },
        {
          "group": "MSSR B",
          "label": "Status",
          "tipe": "String",
          "rawValue": "O:MSSR Global Status OK",
          "unit": ""
        }
      ],
      "System": [
        {
          "group": "",
          "label": "Main Status",
          "tipe": "Digital",
          "rawValue": "Ok, Error, Warning",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 1",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "214",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 1",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "208",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BPN",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BPN",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BPN",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BJM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BJM",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "APOID Data / Input BJM",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "196",
          "unit": ""
        },
        {
          "group": "APOID Data / Input SUB",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Input SUB",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "APOID Data / Input SUB",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "623",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 2",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "272",
          "unit": ""
        },
        {
          "group": "APOID Data / Output 2",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "272",
          "unit": ""
        },
        {
          "group": "APOID Data / Input AMQ",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Alarm, Off, Ok, Disconnected",
          "unit": ""
        },
        {
          "group": "APOID Data / Input AMQ",
          "label": "TX",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "APOID Data / Input AMQ",
          "label": "RX",
          "tipe": "Analog",
          "rawValue": "99",
          "unit": ""
        },
        {
          "group": "APOID Video / Video A",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "APOID Video / Video B",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        }
      ],
      "SCS Control": [
        {
          "group": "SCS CONTROL A",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SCS CONTROL B",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        }
      ],
      "Switch Board": [
        {
          "group": "MSSR A",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Off",
          "unit": ""
        },
        {
          "group": "MSSR B",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Auto Backup",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        }
      ],
      "MSSR": [
        {
          "group": "Main Status",
          "label": "Main Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "MSSR Power",
          "label": "Status MSSR A",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "MSSR Power",
          "label": "Status MSSR B",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "SSR",
          "label": "Main Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR",
          "label": "SSR Active Channel",
          "tipe": "String",
          "rawValue": "Channel A, Channel B",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "Input",
          "tipe": "Digital",
          "rawValue": "Normal, Block",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "Power Sum",
          "tipe": "Analog",
          "rawValue": "3340",
          "unit": "W"
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "Power Omega",
          "tipe": "Analog",
          "rawValue": "2380",
          "unit": "W"
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "VSWR Sum",
          "tipe": "Analog",
          "rawValue": "1.3",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Transmitter",
          "label": "VSWR Omega",
          "tipe": "Analog",
          "rawValue": "1.3",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Smode Proc",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Smode Proc",
          "label": "Tracker",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Smode Proc",
          "label": "Extractor",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Smode Proc",
          "label": "RMM",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / DIMOD",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Extractor",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR A / Extractor",
          "label": "GPS Receiver",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "Input",
          "tipe": "Digital",
          "rawValue": "Normal, Block",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "Power Sum",
          "tipe": "Analog",
          "rawValue": "3340",
          "unit": "W"
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "Power Omega",
          "tipe": "Analog",
          "rawValue": "2380",
          "unit": "W"
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "VSWR Sum",
          "tipe": "Analog",
          "rawValue": "1.3",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Transmitter",
          "label": "VSWR Omega",
          "tipe": "Analog",
          "rawValue": "1.3",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Smode Proc",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Smode Proc",
          "label": "Tracker",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Smode Proc",
          "label": "Extractor",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Smode Proc",
          "label": "RMM",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / DIMOD",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Extractor",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "SSR / SSR B / Extractor",
          "label": "GPS Receiver",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A",
          "label": "Operational Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "LO 1",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "LO 2",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Receiver Supply 18V",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Receiver Supply 12 V",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Inverter PS",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Inverter Output",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Motor 1",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Motor 2",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Operational Status",
          "label": "Antenna Block",
          "tipe": "Digital",
          "rawValue": "Normal, Block",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "Rotation On",
          "tipe": "Digital",
          "rawValue": "Off, Single, Both",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "Time of Revolution",
          "tipe": "Analog",
          "rawValue": "4.9",
          "unit": "s"
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "ACP My",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "ACP Cross",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "ARP My",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / Angle Information",
          "label": "ARP Cross",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / HF Relay",
          "label": "Sum",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / HF Relay",
          "label": "Diff",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL A / HF Relay",
          "label": "Omega",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B",
          "label": "Operational Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "LO 1",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "LO 2",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Receiver Supply 18V",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Receiver Supply 12 V",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Inverter PS",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Inverter Output",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Motor 1",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Motor 2",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Operational Status",
          "label": "Antenna Block",
          "tipe": "Digital",
          "rawValue": "Normal, Block",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "Rotation On",
          "tipe": "Digital",
          "rawValue": "Off, Single, Both",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "Time of Revolution",
          "tipe": "Analog",
          "rawValue": "4.9",
          "unit": "s"
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "ACP My",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "ACP Cross",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "ARP My",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / Angle Information",
          "label": "ARP Cross",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / HF Relay",
          "label": "Sum",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / HF Relay",
          "label": "Diff",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        },
        {
          "group": "AILAN / CHANNEL B / HF Relay",
          "label": "Omega",
          "tipe": "Digital",
          "rawValue": "A, B, Error",
          "unit": ""
        }
      ],
      "RADAR CONTROL": [
        {
          "group": "",
          "label": "Power Supply A",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Power Supply B",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Obstacle Light A",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Obstacle Light B",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Smoke Sensor A",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Smoke Sensor B",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Temp Range A",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Temp Range B",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "SWBoard Overvolt A",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "SWBoard Overvolt B",
          "tipe": "Digital",
          "rawValue": "Ok, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Electronics SSR A",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Electronics SSR B",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Status A",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        },
        {
          "group": "",
          "label": "Status B",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Error",
          "unit": ""
        }
      ]
    },
    "THALES": {
      "MSSR": [
        {
          "group": "MMSR 1",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "Receiver and Processor",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "Data Processing Computer",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "Time Stamping",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Time Stamping / Time Stamping 1",
          "label": "NTP Server 1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Time Stamping / Time Stamping 1",
          "label": "NTP Server 2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Time Stamping / Time Stamping 2",
          "label": "NTP Server 1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Time Stamping / Time Stamping 2",
          "label": "NTP Server 2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Interface / Interface 1",
          "label": "Lines-1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Interface / Interface 1",
          "label": "Lines-2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Interface / Interface 2",
          "label": "Lines-1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1 / Interface / Interface 2",
          "label": "Lines-2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 2",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 3",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 4",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 5",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 6",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 7",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 1",
          "label": "ATC 8",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "Receiver and Processor",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "Data Processing Computer",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "Time Stamping",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Time Stamping / Time Stamping 1",
          "label": "NTP Server 1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Time Stamping / Time Stamping 1",
          "label": "NTP Server 2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Time Stamping / Time Stamping 2",
          "label": "NTP Server 1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Time Stamping / Time Stamping 2",
          "label": "NTP Server 2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Interface / Interface 1",
          "label": "Lines-1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Interface / Interface 1",
          "label": "Lines-2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Interface / Interface 2",
          "label": "Lines-1",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2 / Interface / Interface 2",
          "label": "Lines-2",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 2",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 3",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 4",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 5",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 6",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 7",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        },
        {
          "group": "MMSR 2",
          "label": "ATC 8",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Disabled, Unknown",
          "unit": ""
        }
      ],
      "Measurement": [
        {
          "group": "MRP 1",
          "label": "CPU Load",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 1",
          "label": "Average Rotation Duration",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "s"
        },
        {
          "group": "MRP 1",
          "label": "(Re -) Interrogation Rate",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 1",
          "label": "Number of Plots Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 1",
          "label": "Number of Tracks Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 1",
          "label": "Tracks Updated By SSR Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 1",
          "label": "Tracks Updated By RC Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 1",
          "label": "Tracks Updated By AC Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 1",
          "label": "Tracks Under Init. Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 1",
          "label": "Dup.Address Tracks Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 2",
          "label": "CPU Load",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 2",
          "label": "Average Rotation Duration",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "s"
        },
        {
          "group": "MRP 2",
          "label": "(Re -) Interrogation Rate",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 2",
          "label": "Number of Plots Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 2",
          "label": "Number of Tracks Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 2",
          "label": "Tracks Updated By SSR Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 2",
          "label": "Tracks Updated By RC Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "MRP 2",
          "label": "Tracks Updated By AC Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 2",
          "label": "Tracks Under Init. Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "MRP 2",
          "label": "Dup.Address Tracks Per Scan",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        }
      ],
      "DATA REGROUPING UNIT": [
        {
          "group": "",
          "label": "MRP - 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "MRP - 2",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "Global_LLT - 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "Global_LLT - 2",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "JBus (ABB) - 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "JBus (ABB) - 2",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        },
        {
          "group": "",
          "label": "JBus (WAGO) - 1",
          "tipe": "Digital",
          "rawValue": "Connected, Disconnected, Unknown",
          "unit": ""
        }
      ],
      "ANTENNA": [
        {
          "group": "Breakers",
          "label": "3 Phases Key Switch",
          "tipe": "Digital",
          "rawValue": "Open, Closed, Unknown",
          "unit": ""
        },
        {
          "group": "Breakers",
          "label": "Channel 1 (Motor)",
          "tipe": "Digital",
          "rawValue": "Open, Closed, Unknown",
          "unit": ""
        },
        {
          "group": "Breakers",
          "label": "Channel 2 (Motor)",
          "tipe": "Digital",
          "rawValue": "Open, Closed, Unknown",
          "unit": ""
        },
        {
          "group": "Breakers",
          "label": "Power Supply (Low Power)",
          "tipe": "Digital",
          "rawValue": "Open, Closed, Unknown",
          "unit": ""
        },
        {
          "group": "Motors",
          "label": "Motor 1",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Motors",
          "label": "Motor 2",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "Local/Remote",
          "tipe": "Digital",
          "rawValue": "Remote, Local, Unknown",
          "unit": ""
        },
        {
          "group": "Rotation",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Rotation",
          "label": "Control",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Mechanism Oil Level",
          "tipe": "Digital",
          "rawValue": "Correct, Low, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "TX Flashing Light",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Speed Regulator",
          "tipe": "Digital",
          "rawValue": "Correct, Failed, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Reductor Oil Level",
          "tipe": "Digital",
          "rawValue": "Correct, Low, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Motor Overload",
          "tipe": "Digital",
          "rawValue": "Yes, No, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "24 V Power Supply 1",
          "tipe": "Digital",
          "rawValue": "Correct, Failed, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "24 V Power Supply 2",
          "tipe": "Digital",
          "rawValue": "Correct, Failed, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Motor Temperature",
          "tipe": "Digital",
          "rawValue": "Normal, Low, High, Unknown",
          "unit": ""
        },
        {
          "group": "Alarms",
          "label": "Emergency Stop",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        }
      ],
      "ANCILLARIES": [
        {
          "group": "Power Distribution",
          "label": "High Power",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Power Distribution",
          "label": "Low Power",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Power Distribution",
          "label": "Channel A",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Power Distribution",
          "label": "ChannelB",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Power Distribution",
          "label": "Control Status",
          "tipe": "Digital",
          "rawValue": "Remote, Local, Unknown",
          "unit": ""
        },
        {
          "group": "Power Distribution",
          "label": "Radar Control",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "Air",
          "label": "Air Conditioning",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "On Inverter",
          "tipe": "Digital",
          "rawValue": "On, No, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "On Battery",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "On By-Pass",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "Battery Voltage",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Control",
          "label": "Contact",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Generator Set",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Generator Set",
          "label": "Fuel Level",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Fire",
          "label": "Radar Room",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Fire",
          "label": "Building Services",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Intrusion",
          "label": "Radar Room",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Intrusion",
          "label": "Building Services",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Temperature",
          "label": "Radar Room",
          "tipe": "Digital",
          "rawValue": "Alarm, No Alarm, Unknown",
          "unit": ""
        },
        {
          "group": "Sensor / Temperature",
          "label": "Building Services",
          "tipe": "Digital",
          "rawValue": "Used, Not Used, Unknown",
          "unit": ""
        }
      ],
      "STATION CONTROL": [
        {
          "group": "MRP1 Control",
          "label": "Operating State",
          "tipe": "Digital",
          "rawValue": "Operational, Maintenance, Unknown",
          "unit": ""
        },
        {
          "group": "MRP1 Control",
          "label": "Transmission Control",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "MRP1 Control",
          "label": "Equipment Configuration State",
          "tipe": "Digital",
          "rawValue": "To Antenna, To Load, Unknown",
          "unit": ""
        },
        {
          "group": "MRP1 Control",
          "label": "Control State",
          "tipe": "Digital",
          "rawValue": "SDPT, RCMS, Unknown",
          "unit": ""
        },
        {
          "group": "MRP2 Control",
          "label": "Operating State",
          "tipe": "Digital",
          "rawValue": "Operational, Maintenance, Unknown",
          "unit": ""
        },
        {
          "group": "MRP2 Control",
          "label": "Transmission Control",
          "tipe": "Digital",
          "rawValue": "On, Off, Unknown",
          "unit": ""
        },
        {
          "group": "MRP2 Control",
          "label": "Equipment Configuration State",
          "tipe": "Digital",
          "rawValue": "To Antenna, To Load, Unknown",
          "unit": ""
        },
        {
          "group": "MRP2 Control",
          "label": "Control State",
          "tipe": "Digital",
          "rawValue": "SDPT, RCMS, Unknown",
          "unit": ""
        }
      ]
    },
    "SELEX": {
      "MSSR": [
        {
          "group": "MSSR 1",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "DPC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Time Stamp",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Tech Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, (Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "TRC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "DPC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Time Stamp",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Tech Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, (Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "TRC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 1",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 2",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 3",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 4",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 5",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 6",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 7",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 8",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        }
      ],
      "RADAR QUALITY": [
        {
          "group": "",
          "label": "Radar Quality A",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby, Not in Dictionary, Masked",
          "unit": ""
        },
        {
          "group": "",
          "label": "Radar Quality B",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby, Not in Dictionary, Masked",
          "unit": ""
        }
      ],
      "DRU DATA QUALITY": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Failed",
          "unit": ""
        }
      ],
      "RADAR": [
        {
          "group": "",
          "label": "Antenna",
          "tipe": "Digital",
          "rawValue": "Remote, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "Ancillaries",
          "tipe": "Digital",
          "rawValue": "Remote, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "RCMS",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "",
          "label": "LLT",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        }
      ],
      "ANTENNA": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "ANCILLARIES": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "RCMS": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "LLT": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ]
    },
    "NRPL": {
      "MSSR": [
        {
          "group": "MSSR 1",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "DPC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Time Stamp",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Tech Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, (Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "TRC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "RF Unit",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "DPC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Time Stamp",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Interface",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Tech Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, (Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "TRC",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "MSSR 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 1",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 2",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 3",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 4",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 5",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 6",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 7",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        },
        {
          "group": "",
          "label": "ATC 8",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary), None Visible",
          "unit": ""
        }
      ],
      "RADAR QUALITY": [
        {
          "group": "",
          "label": "Radar Quality A",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby, Not in Dictionary, Masked",
          "unit": ""
        },
        {
          "group": "",
          "label": "Radar Quality B",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby, Not in Dictionary, Masked",
          "unit": ""
        }
      ],
      "DRU DATA QUALITY": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Failed",
          "unit": ""
        }
      ],
      "RADAR": [
        {
          "group": "",
          "label": "Antenna",
          "tipe": "Digital",
          "rawValue": "Remote, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "Ancillaries",
          "tipe": "Digital",
          "rawValue": "Remote, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "RCMS",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        },
        {
          "group": "",
          "label": "LLT",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Standby(Not in Dicitionary)",
          "unit": ""
        }
      ],
      "ANTENNA": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "ANCILLARIES": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "RCMS": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ],
      "LLT": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Unknown, Maintenance, (Not in Dictionary)",
          "unit": ""
        }
      ]
    }
  },
  "NAV": {
    "SELEX": {
      "LLZ & GP": [
        {
          "group": "TX 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, Transmitting",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Main/Standby",
          "tipe": "Digital",
          "rawValue": "Main, Standby",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Active",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, Transmitting",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Main/Standby",
          "tipe": "Digital",
          "rawValue": "Main, Standby",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Active",
          "unit": ""
        },
        {
          "group": "",
          "label": "AC",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "On Battery",
          "tipe": "Digital",
          "rawValue": "Normal, Warning",
          "unit": ""
        },
        {
          "group": "",
          "label": "Communication",
          "tipe": "Digital",
          "rawValue": "Health, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Dual, Single",
          "unit": ""
        },
        {
          "group": "",
          "label": "Mode",
          "tipe": "Digital",
          "rawValue": "Normal, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maintenance Alert",
          "tipe": "Digital",
          "rawValue": "Maintenance, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Integral Primary Alarm",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Integral Monitor Bypass",
          "tipe": "Digital",
          "rawValue": "Normal, By Pass",
          "unit": ""
        }
      ]
    },
    "MOPIENS": {
      "GP-LLZ": [
        {
          "group": "Monitor 1",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Course Line DDM",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Course Line SDM",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Course Line RF",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Displ. Sens DDM",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Displ. Sens SDM",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Displ. Sens RF",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        }
      ],
      "DME": [
        {
          "group": "Monitor 1",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "System Delay",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Pulse Spacing",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Pulse Duration",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Pulse Rise Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Pulse Decay Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Forward Peak Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Reply Efficiency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Reply Pulse Pair Rate",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Ident Code",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "System Delay",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Pulse Spacing",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Pulse Duration",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Pulse Rise Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Pulse Decay Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Forward Peak Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Reply Efficiency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Reply Pulse Pair Rate",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Ident Code",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        }
      ],
      "DVOR": [
        {
          "group": "Monitor 1 / Transmitter",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter / Output Power",
          "label": "Carrier",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter / FM Index",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter / AM Modulation Depth",
          "label": "30 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter / AM Modulation Depth",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Transmitter / AM Modulation Depth",
          "label": "1020 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Ident",
          "label": "Ident Code",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Ident",
          "label": "RF Input Level",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Ident / Distortion",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "34.9",
          "unit": "Hz"
        },
        {
          "group": "Monitor 1 / Ident / Frequency",
          "label": "Carrier",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Ident / Frequency",
          "label": "USB",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Ident / Frequency",
          "label": "LSB",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "Standby, Main, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter / Output Power",
          "label": "Carrier",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter / FM Index",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter / AM Modulation Depth",
          "label": "30 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter / AM Modulation Depth",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Transmitter / AM Modulation Depth",
          "label": "1020 Hz",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Ident",
          "label": "Ident Code",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Ident",
          "label": "RF Input Level",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Ident / Distortion",
          "label": "9960 Hz",
          "tipe": "Analog",
          "rawValue": "34.9",
          "unit": "Hz"
        },
        {
          "group": "Monitor 2 / Ident / Frequency",
          "label": "Carrier",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Ident / Frequency",
          "label": "USB",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Ident / Frequency",
          "label": "LSB",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        }
      ]
    },
    "INTERSCAN": {
      "DME": [
        {
          "group": "",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Normal, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Transfer",
          "tipe": "Digital",
          "rawValue": "Transfer, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Shutdown",
          "tipe": "Digital",
          "rawValue": "Shutdown, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maintenance",
          "tipe": "Digital",
          "rawValue": "Maintenance, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Local Control",
          "tipe": "Digital",
          "rawValue": "Local, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Primary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Secondary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 1",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 2",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Mains OK",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal AC Power",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        }
      ],
      "DVOR 1": [
        {
          "group": "",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Normal, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Transfer",
          "tipe": "Digital",
          "rawValue": "Transfer, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Shutdown",
          "tipe": "Digital",
          "rawValue": "Shutdown, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maintenance",
          "tipe": "Digital",
          "rawValue": "Maintenance, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Local Control",
          "tipe": "Digital",
          "rawValue": "Local, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Primary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Secondary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 1",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 2",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Mains OK",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal AC Power",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        }
      ],
      "DVOR 2": [
        {
          "group": "",
          "label": "TX 1",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "TX 2",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Normal, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Transfer",
          "tipe": "Digital",
          "rawValue": "Transfer, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Shutdown",
          "tipe": "Digital",
          "rawValue": "Shutdown, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maintenance",
          "tipe": "Digital",
          "rawValue": "Maintenance, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Local Control",
          "tipe": "Digital",
          "rawValue": "Local, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Primary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Secondary Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor Alarm",
          "tipe": "Digital",
          "rawValue": "Alarm, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 1",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery Charge 2",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Mains OK",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal AC Power",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        }
      ]
    },
    "AMS (SELEX)": {
      "ILS": [
        {
          "group": "",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Warning, Normal, Blank",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, Transmitting",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Main/Standby",
          "tipe": "Digital",
          "rawValue": "Main, Standby",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Active",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, Transmitting",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Main/Standby",
          "tipe": "Digital",
          "rawValue": "Main, Standby",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Active",
          "unit": ""
        },
        {
          "group": "",
          "label": "AC",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "On Battery",
          "tipe": "Digital",
          "rawValue": "Normal, Warning",
          "unit": ""
        },
        {
          "group": "",
          "label": "Communication",
          "tipe": "Digital",
          "rawValue": "Health, Off",
          "unit": ""
        },
        {
          "group": "",
          "label": "Transmitter",
          "tipe": "Digital",
          "rawValue": "Dual, Single",
          "unit": ""
        },
        {
          "group": "",
          "label": "Mode",
          "tipe": "Digital",
          "rawValue": "Normal, Local",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maintenance Alert",
          "tipe": "Digital",
          "rawValue": "Maintenance, Normal",
          "unit": ""
        },
        {
          "group": "",
          "label": "Integral Primary Alarm",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "",
          "label": "Integral Monitor Bypass",
          "tipe": "Digital",
          "rawValue": "Normal, By Pass",
          "unit": ""
        }
      ]
    },
    "THALES": {
      "GP - LLZ": [
        {
          "group": "TX 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor 1",
          "tipe": "Digital",
          "rawValue": "Aerial, Bypass, Fault, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor 2",
          "tipe": "Digital",
          "rawValue": "Aerial, Bypass, Fault, Disconnected",
          "unit": ""
        }
      ],
      "DVOR-DME": [
        {
          "group": "TX 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "On Antenna",
          "tipe": "Digital",
          "rawValue": "Load, Aerial, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor 1",
          "tipe": "Digital",
          "rawValue": "Aerial, Bypass, Fault, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor 2",
          "tipe": "Digital",
          "rawValue": "Aerial, Bypass, Fault, Disconnected",
          "unit": ""
        }
      ]
    },
    "NORMARC": {
      "GP": [
        {
          "group": "",
          "label": "Param",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Disagree",
          "tipe": "Digital",
          "rawValue": "Normal, Disagree, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Battery",
          "tipe": "Digital",
          "rawValue": "Normal, Fault, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Ident",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Maint",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Standby",
          "tipe": "Digital",
          "rawValue": "Main TX, Standby TX, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Service",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Alarm",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Warning",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Course",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Clearance",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "TX To Air",
          "tipe": "Digital",
          "rawValue": "TX1, TX2, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "TX1, TX2, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Course",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Clearance",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "TX To Air",
          "tipe": "Digital",
          "rawValue": "TX1, TX2, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Main",
          "tipe": "Digital",
          "rawValue": "TX1, TX2, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Interlock",
          "tipe": "Digital",
          "rawValue": "Override, Interlocked, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Local Control",
          "tipe": "Digital",
          "rawValue": "Local, Remote, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Auto",
          "tipe": "Digital",
          "rawValue": "Automatic, Manual, Disconnected",
          "unit": ""
        },
        {
          "group": "",
          "label": "Write Protect",
          "tipe": "Digital",
          "rawValue": "Off, On, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Displ. Sens RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Clearance RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Near Field RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "ID Level",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "Diff Freq",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "ID Act",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "Self Test",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "DC 1",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "DC 2",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "DC 3",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Course Line Ident",
          "label": "DC 4",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field DDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field DDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field SDM",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field SDM",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Displ. Sens RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Clearance RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field RF",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Near Field RF",
          "label": "Value",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "ID Level",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "Diff Freq",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "ID Act",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "Self Test",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "DC 1",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "DC 2",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "DC 3",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Course Line Ident",
          "label": "DC 4",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Alarm, Disconnected",
          "unit": ""
        }
      ]
    },
    "FERNAU": {
      "DME": [
        {
          "group": "Monitor 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Fail",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Usage",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Power",
          "tipe": "Digital",
          "rawValue": "Mains, Battery",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "RS485",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "LRU",
          "tipe": "Digital",
          "rawValue": "Normal, Failure",
          "unit": ""
        },
        {
          "group": "Monitor 1",
          "label": "Setting Used",
          "tipe": "Digital",
          "rawValue": "RAM, EEPROM, PROM",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Fail",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Usage",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Power",
          "tipe": "Digital",
          "rawValue": "Mains, Battery",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "RS485",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "LRU",
          "tipe": "Digital",
          "rawValue": "Normal, Failure",
          "unit": ""
        },
        {
          "group": "Monitor 2",
          "label": "Setting Used",
          "tipe": "Digital",
          "rawValue": "RAM, EEPROM, PROM",
          "unit": ""
        },
        {
          "group": "TXP 1",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Fail",
          "unit": ""
        },
        {
          "group": "TXP 1",
          "label": "Usage",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "TXP 2",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Warning, Fail",
          "unit": ""
        },
        {
          "group": "TXP 2",
          "label": "Usage",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "",
          "label": "CW Overload",
          "tipe": "Digital",
          "rawValue": "Normal, Overload",
          "unit": ""
        },
        {
          "group": "",
          "label": "Traffic Overload",
          "tipe": "Digital",
          "rawValue": "Normal, Overload",
          "unit": ""
        },
        {
          "group": "",
          "label": "Beacon Status",
          "tipe": "Digital",
          "rawValue": "Normal, Transfer, Shutdown",
          "unit": ""
        },
        {
          "group": "",
          "label": "Monitor Override",
          "tipe": "Digital",
          "rawValue": "Disabled, RMM Enabled",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "TX Video",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "LVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "HVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "TX Control",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "Exciter",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "Low Power Amp",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 1",
          "label": "Circuit Breaker",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "TX Video",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "LVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "HVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "TX Control",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "Exciter",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "Low Power Amp",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transponder / CPU 2",
          "label": "Circuit Breaker",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 1",
          "label": "Monitor Status",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 1",
          "label": "RF Generator",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 1",
          "label": "LVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 1",
          "label": "Circuit Breaker",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 2",
          "label": "Monitor Status",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 2",
          "label": "RF Generator",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 2",
          "label": "LVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Monitor / CPU 2",
          "label": "Circuit Breaker",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / CPU",
          "label": "CPU 1",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / CPU",
          "label": "CPU 2",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 1",
          "label": "Mains",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 1",
          "label": "Charger Status",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 1",
          "label": "Battery Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Low",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 2",
          "label": "Mains",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 2",
          "label": "Charger Status",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Power Source / CPU 2",
          "label": "Battery Status",
          "tipe": "Digital",
          "rawValue": "Off, On, Low",
          "unit": ""
        },
        {
          "group": "LRU Status / LSI",
          "label": "LVPS",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / LSI",
          "label": "Circuit Breaker",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status / Transfer Status",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "LRU Status",
          "label": "Watchdogs",
          "tipe": "Digital",
          "rawValue": "Ok, Fail",
          "unit": ""
        },
        {
          "group": "Amplifier Status / Low Power Amplifier",
          "label": "Input",
          "tipe": "Digital",
          "rawValue": "Input OK, Input Fail, Input Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / Low Power Amplifier",
          "label": "Output Power",
          "tipe": "Digital",
          "rawValue": "Output OK, Output Fail, Output OFF",
          "unit": ""
        },
        {
          "group": "Amplifier Status / Low Power Amplifier",
          "label": "Temperature",
          "tipe": "Digital",
          "rawValue": "Temp OK, Temp Trip",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 1",
          "label": "Fault",
          "tipe": "Digital",
          "rawValue": "VSWR Ok, VSWR Trip",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 1",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 1",
          "label": "Control Profile",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 1",
          "label": "Pulse Shape",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 2",
          "label": "Fault",
          "tipe": "Digital",
          "rawValue": "VSWR Ok, VSWR Trip",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 2",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 2",
          "label": "Control Profile",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / VSWR / CPU 2",
          "label": "Pulse Shape",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / HVPS / CPU 1",
          "label": "Enabled",
          "tipe": "Digital",
          "rawValue": "HVPS Enabled, HVPS Disabled",
          "unit": ""
        },
        {
          "group": "Amplifier Status / HVPS / CPU 1",
          "label": "On",
          "tipe": "Digital",
          "rawValue": "HVPS On, HVPS Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / HVPS / CPU 2",
          "label": "Enabled",
          "tipe": "Digital",
          "rawValue": "HVPS Enabled, HVPS Disabled",
          "unit": ""
        },
        {
          "group": "Amplifier Status / HVPS / CPU 2",
          "label": "On",
          "tipe": "Digital",
          "rawValue": "HVPS On, HVPS Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "Clock",
          "tipe": "Digital",
          "rawValue": "Clock Ok, Clock Fail",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "Output False",
          "tipe": "Digital",
          "rawValue": "O/P Pulses OK, O/P Pulses Fail, O/P Pulses Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "Pulse 2",
          "tipe": "Digital",
          "rawValue": "Pulse2 Ok, Pulse2 Fail, Pulse2 Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "TXC PSU",
          "tipe": "Digital",
          "rawValue": "TXC PSU OK, TXC PSU Fail",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "Fan Status",
          "tipe": "Digital",
          "rawValue": "Fan Status Off, Fan Status Low, Fan Status High",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 1",
          "label": "28 V dc",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "Clock",
          "tipe": "Digital",
          "rawValue": "Clock Ok, Clock Fail",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "Output False",
          "tipe": "Digital",
          "rawValue": "O/P Pulses OK, O/P Pulses Fail, O/P Pulses Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "Pulse 2",
          "tipe": "Digital",
          "rawValue": "Pulse2 Ok, Pulse2 Fail, Pulse2 Off",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "TXC PSU",
          "tipe": "Digital",
          "rawValue": "TXC PSU OK, TXC PSU Fail",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "Fan Status",
          "tipe": "Digital",
          "rawValue": "Fan Status Off, Fan Status Low, Fan Status High",
          "unit": ""
        },
        {
          "group": "Amplifier Status / TXC BITE / CPU 2",
          "label": "28 V dc",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Ident Presence",
          "tipe": "Digital",
          "rawValue": "Keyer OK, Keyer Fail, Sync Fail, Keyer Off",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Monitor Status",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "TX Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Decode Rate",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Reply Delay",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Reply Spacing",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Pulse Rise Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Pulses",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Pulse Width",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Pulse Fall Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "Reply Diff",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 1",
          "label": "TX Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Ident Presence",
          "tipe": "Digital",
          "rawValue": "Keyer OK, Keyer Fail, Sync Fail, Keyer Off",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Monitor Status",
          "tipe": "Digital",
          "rawValue": "Live, Standby",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "TX Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Decode Rate",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Reply Delay",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Reply Spacing",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Pulse Rise Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Pulses",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Pulse Width",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Pulse Fall Time",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "Reply Diff",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Parameters / CPU 2",
          "label": "TX Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        }
      ]
    },
    "INDRA": {
      "DVOR": [
        {
          "group": "Status",
          "label": "Inhibit",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm, Off, Disconnected",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "DVOR",
          "tipe": "Digital",
          "rawValue": "No Fault, Secondary, Primary, Disconnect",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Operate",
          "tipe": "Digital",
          "rawValue": "Main, Standby, Shutdown, Disconnect",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Master",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Selected System",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Transmitters Enabled",
          "tipe": "String",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Bearing Absolute",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Bearing Relative",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "REF 30 Hz AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Side AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Carrier Input Level",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Subcarrier FM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Sideband FM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "REF AM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Carrier Frequency Err",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 1 / Parameter",
          "label": "Subcarrier Unintended AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Bearing Absolute",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Bearing Relative",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "REF 30 Hz AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Side AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Carrier Input Level",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Subcarrier FM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Sideband FM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "REF AM Frequency",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Carrier Frequency Err",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Monitor 2 / Parameter",
          "label": "Subcarrier Unintended AM",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Power",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        },
        {
          "group": "Power",
          "label": "Reverse Power",
          "tipe": "Analog",
          "rawValue": "",
          "unit": ""
        }
      ]
    },
    "AWA": {
      "DVOR 1": [
        {
          "group": "Status",
          "label": "TX 1 ON",
          "tipe": "Digital",
          "rawValue": "Off, On, Error",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "TX 2 ON",
          "tipe": "Digital",
          "rawValue": "Off, On, Error",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Normal, Off",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Transfer",
          "tipe": "Digital",
          "rawValue": "Transfer, Normal",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Shutdown",
          "tipe": "Digital",
          "rawValue": "Shutdown, Normal",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Battery",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Normal AC Power",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        }
      ],
      "DVOR 2": [
        {
          "group": "Status",
          "label": "TX 1 ON",
          "tipe": "Digital",
          "rawValue": "Off, On, Error",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "TX 2 ON",
          "tipe": "Digital",
          "rawValue": "Off, On, Error",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Normal",
          "tipe": "Digital",
          "rawValue": "Normal, Off",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Transfer",
          "tipe": "Digital",
          "rawValue": "Transfer, Normal",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Shutdown",
          "tipe": "Digital",
          "rawValue": "Shutdown, Normal",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Battery",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        },
        {
          "group": "Status",
          "label": "Normal AC Power",
          "tipe": "Digital",
          "rawValue": "Normal, Alarm",
          "unit": ""
        }
      ]
    }
  },
  "COM": {
    "PAE": {
      "VHF 1": [
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 1",
          "label": "Power Level",
          "tipe": "Analog",
          "rawValue": "37",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "1",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Carrier Offset",
          "tipe": "String",
          "rawValue": "OFF, -7kHz",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 1",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-107",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "SN Threshold",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dB"
        },
        {
          "group": "RX 1",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "S/N + Carrier",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        }
      ],
      "VHF 2": [
        {
          "group": "TX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 2",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 2",
          "label": "Power Level",
          "tipe": "Analog",
          "rawValue": "37",
          "unit": "dBm"
        },
        {
          "group": "TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "1",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Carrier Offset",
          "tipe": "String",
          "rawValue": "OFF, -7kHz",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "RX 2",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 2",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-107",
          "unit": "dBm"
        },
        {
          "group": "RX 2",
          "label": "SN Threshold",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dB"
        },
        {
          "group": "RX 2",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "S/N + Carrier",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        }
      ]
    },
    "R&S": {
      "VHF 1": [
        {
          "group": "TX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "10, \"LOMBOK ADC MAIN\"",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "118.55",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 1",
          "label": "TX Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Watt"
        },
        {
          "group": "TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Audio Level",
          "tipe": "Analog",
          "rawValue": "-109",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Remote Status",
          "tipe": "String",
          "rawValue": "Remote",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "DC Voltage",
          "tipe": "String",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "VSWR High",
          "tipe": "Digital",
          "rawValue": "Normal, Above 2",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Transmit",
          "tipe": "Digital",
          "rawValue": "No Transmit, Transmit Carrier",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Active State",
          "tipe": "Digital",
          "rawValue": "Active, Deactive, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Operational Go No Go",
          "tipe": "Digital",
          "rawValue": "No Go, Go, Initialising, No Server, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Power Level",
          "tipe": "Digital",
          "rawValue": "Normal, Low, Error",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Interval V",
          "tipe": "String",
          "rawValue": "28.5",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Temp PSU",
          "tipe": "String",
          "rawValue": "44",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Temp RX",
          "tipe": "String",
          "rawValue": "31",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "10, \"LOMBOK ADC MAIN\"",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "118.55",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 1",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "10",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Audio Level",
          "tipe": "Analog",
          "rawValue": "-109",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Remote Status",
          "tipe": "String",
          "rawValue": "Remote",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "DC Voltage",
          "tipe": "String",
          "rawValue": "3.3",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Squelch",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "No Signal, Received",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Active State",
          "tipe": "Digital",
          "rawValue": "Active, Deactive, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Operational Go No Go",
          "tipe": "Digital",
          "rawValue": "No Go, Go, Initialising, No Server, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Power Level",
          "tipe": "Digital",
          "rawValue": "Normal, Low, Error",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Interval V",
          "tipe": "String",
          "rawValue": "29.5",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Temp PSU",
          "tipe": "String",
          "rawValue": "64",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Temp RX",
          "tipe": "String",
          "rawValue": "58",
          "unit": ""
        }
      ],
      "VHF 2": [
        {
          "group": "TX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "10, \"LOMBOK ADC MAIN\"",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "118.55",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 1",
          "label": "TX Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Watt"
        },
        {
          "group": "TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Audio Level",
          "tipe": "Analog",
          "rawValue": "-109",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Remote Status",
          "tipe": "String",
          "rawValue": "Remote",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "DC Voltage",
          "tipe": "String",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "VSWR High",
          "tipe": "Digital",
          "rawValue": "Normal, Above 2",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Transmit",
          "tipe": "Digital",
          "rawValue": "No Transmit, Transmit Carrier",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Active State",
          "tipe": "Digital",
          "rawValue": "Active, Deactive, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Operational Go No Go",
          "tipe": "Digital",
          "rawValue": "No Go, Go, Initialising, No Server, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Power Level",
          "tipe": "Digital",
          "rawValue": "Normal, Low, Error",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Interval V",
          "tipe": "String",
          "rawValue": "28.5",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Temp PSU",
          "tipe": "String",
          "rawValue": "44",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Temp RX",
          "tipe": "String",
          "rawValue": "31",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "10, \"LOMBOK ADC MAIN\"",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "118.55",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 1",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "10",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Audio Level",
          "tipe": "Analog",
          "rawValue": "-109",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Remote Status",
          "tipe": "String",
          "rawValue": "Remote",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "DC Voltage",
          "tipe": "String",
          "rawValue": "3.3",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Squelch",
          "tipe": "Digital",
          "rawValue": "On, Off",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Receiver",
          "tipe": "Digital",
          "rawValue": "No Signal, Received",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Active State",
          "tipe": "Digital",
          "rawValue": "Active, Deactive, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Operational Go No Go",
          "tipe": "Digital",
          "rawValue": "No Go, Go, Initialising, No Server, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Power Level",
          "tipe": "Digital",
          "rawValue": "Normal, Low, Error",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Interval V",
          "tipe": "String",
          "rawValue": "29.5",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Temp PSU",
          "tipe": "String",
          "rawValue": "64",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Temp RX",
          "tipe": "String",
          "rawValue": "58",
          "unit": ""
        }
      ]
    },
    "BECKER": {
      "VHF 1": [
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 1",
          "label": "Power Level",
          "tipe": "Analog",
          "rawValue": "37",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "1",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Carrier Offset",
          "tipe": "String",
          "rawValue": "OFF, -7kHz",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 1",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-107",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "SN Threshold",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dB"
        },
        {
          "group": "RX 1",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "S/N + Carrier",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        }
      ],
      "VHF 2": [
        {
          "group": "TX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 2",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "TX 2",
          "label": "Power Level",
          "tipe": "Analog",
          "rawValue": "37",
          "unit": "dBm"
        },
        {
          "group": "TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "1",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Carrier Offset",
          "tipe": "String",
          "rawValue": "OFF, -7kHz",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "RX 2",
          "label": "Spacing",
          "tipe": "String",
          "rawValue": "25",
          "unit": "kHz"
        },
        {
          "group": "RX 2",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-107",
          "unit": "dBm"
        },
        {
          "group": "RX 2",
          "label": "SN Threshold",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dB"
        },
        {
          "group": "RX 2",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "S/N + Carrier",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Operation Go No Go",
          "tipe": "Digital",
          "rawValue": "Go, No Go, Disconnected",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Event Status",
          "tipe": "Digital",
          "rawValue": "Normal, Error, Disconnected",
          "unit": ""
        }
      ]
    },
    "JOTRON": {
      "VHF 1": [
        {
          "group": "TX 1",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "TA7650",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Line Level",
          "tipe": "Analog",
          "rawValue": "-10",
          "unit": "dB"
        },
        {
          "group": "TX 1",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, Ok, Fail",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "RA7203",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "134.03",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Frequency Offset",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Hz"
        },
        {
          "group": "RX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "unKnown",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "RSSi",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBuV"
        },
        {
          "group": "RX 1",
          "label": "Modulation Level",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "RX 1",
          "label": "S/N Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "dB"
        },
        {
          "group": "RX 1",
          "label": "Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "-101",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "AGC Level",
          "tipe": "Digital",
          "rawValue": "161",
          "unit": "mV"
        },
        {
          "group": "RX 1",
          "label": "Line Level",
          "tipe": "Digital",
          "rawValue": "-50",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / PSU",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1 / RF Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        }
      ],
      "VHF 2": [
        {
          "group": "TX 2",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "TA7650",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 2",
          "label": "Line Level",
          "tipe": "Analog",
          "rawValue": "-10",
          "unit": "dB"
        },
        {
          "group": "TX 2",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBm"
        },
        {
          "group": "TX 2",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, Ok, Fail",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "RA7203",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "134.03",
          "unit": "MHz"
        },
        {
          "group": "RX 2",
          "label": "Frequency Offset",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Hz"
        },
        {
          "group": "RX 2",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "unKnown",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBuV"
        },
        {
          "group": "RX 2",
          "label": "Modulation Level",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "RX 2",
          "label": "S/N Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "dB"
        },
        {
          "group": "RX 2",
          "label": "Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "-101",
          "unit": "dBm"
        },
        {
          "group": "RX 2",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "AGC Level",
          "tipe": "Digital",
          "rawValue": "161",
          "unit": "mV"
        },
        {
          "group": "RX 2",
          "label": "Line Level",
          "tipe": "Digital",
          "rawValue": "-50",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / PSU",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2 / RF Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        }
      ]
    },
    "OTE": {
      "VHF 1": [
        {
          "group": "TX 1",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "TA7650",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 1",
          "label": "Line Level",
          "tipe": "Analog",
          "rawValue": "-10",
          "unit": "dB"
        },
        {
          "group": "TX 1",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBm"
        },
        {
          "group": "TX 1",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, Ok, Fail",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 1 / Modulation Bite / Status / TX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "RA7203",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "134.03",
          "unit": "MHz"
        },
        {
          "group": "RX 1",
          "label": "Frequency Offset",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Hz"
        },
        {
          "group": "RX 1",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "unKnown",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "RSSi",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBuV"
        },
        {
          "group": "RX 1",
          "label": "Modulation Level",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "RX 1",
          "label": "S/N Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "dB"
        },
        {
          "group": "RX 1",
          "label": "Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "-101",
          "unit": "dBm"
        },
        {
          "group": "RX 1",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "RX 1",
          "label": "AGC Level",
          "tipe": "Digital",
          "rawValue": "161",
          "unit": "mV"
        },
        {
          "group": "RX 1",
          "label": "Line Level",
          "tipe": "Digital",
          "rawValue": "-50",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / PSU",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 1 / PSU / Status / RX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 1 / RF Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 1",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 1 / RF Bite / Status / RX 2",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        }
      ],
      "VHF 2": [
        {
          "group": "TX 2",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "TA7650",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "133.1",
          "unit": "MHz"
        },
        {
          "group": "TX 2",
          "label": "Line Level",
          "tipe": "Analog",
          "rawValue": "-10",
          "unit": "dB"
        },
        {
          "group": "TX 2",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBm"
        },
        {
          "group": "TX 2",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "TX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, Ok, Fail",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Total Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "ABB"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Forward Power",
          "tipe": "Analog",
          "rawValue": "-100",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Reflected Power",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "dBm"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "VSWR",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "28 V",
          "tipe": "Analog",
          "rawValue": "27",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "-5 V",
          "tipe": "Analog",
          "rawValue": "-5",
          "unit": "Volt"
        },
        {
          "group": "TX 2 / Modulation Bite / Status / TX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2",
          "label": "Radio ID",
          "tipe": "String",
          "rawValue": "RA7203",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Location",
          "tipe": "String",
          "rawValue": "Location",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Frequency",
          "tipe": "Analog",
          "rawValue": "134.03",
          "unit": "MHz"
        },
        {
          "group": "RX 2",
          "label": "Frequency Offset",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "Hz"
        },
        {
          "group": "RX 2",
          "label": "Mode",
          "tipe": "String",
          "rawValue": "AM",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Squelch State",
          "tipe": "String",
          "rawValue": "unKnown",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "RSSI",
          "tipe": "Analog",
          "rawValue": "-20",
          "unit": "dBuV"
        },
        {
          "group": "RX 2",
          "label": "Modulation Level",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "%"
        },
        {
          "group": "RX 2",
          "label": "S/N Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "dB"
        },
        {
          "group": "RX 2",
          "label": "Squelch Threshold",
          "tipe": "Analog",
          "rawValue": "-101",
          "unit": "dBm"
        },
        {
          "group": "RX 2",
          "label": "Operation Mode",
          "tipe": "Digital",
          "rawValue": "None, Reset, Main, Normal, OFF, Test",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "PTT Mute",
          "tipe": "Digital",
          "rawValue": "None, On, Off",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "Single Channel",
          "tipe": "Digital",
          "rawValue": "Enable, Disable",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "RTP Audio",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": ""
        },
        {
          "group": "RX 2",
          "label": "AGC Level",
          "tipe": "Digital",
          "rawValue": "161",
          "unit": "mV"
        },
        {
          "group": "RX 2",
          "label": "Line Level",
          "tipe": "Digital",
          "rawValue": "-50",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / PSU",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 1",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "DC Internal Current",
          "tipe": "Analog",
          "rawValue": "0",
          "unit": "A"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "12 V",
          "tipe": "Analog",
          "rawValue": "12",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "3.3 V",
          "tipe": "Analog",
          "rawValue": "3",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "5 V",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "Power Input",
          "tipe": "Analog",
          "rawValue": "5",
          "unit": "Volt"
        },
        {
          "group": "RX 2 / PSU / Status / RX 2",
          "label": "Temperature",
          "tipe": "Analog",
          "rawValue": "31",
          "unit": "Celcius"
        },
        {
          "group": "RX 2 / RF Bite",
          "label": "Status",
          "tipe": "Digital",
          "rawValue": "Normal, Warning, Error",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 1",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Lock",
          "tipe": "Digital",
          "rawValue": "Fail, OK, Fail",
          "unit": ""
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "Local Oscillator Level",
          "tipe": "Analog",
          "rawValue": "19",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "IF Current",
          "tipe": "Analog",
          "rawValue": "79",
          "unit": "dBm"
        },
        {
          "group": "RX 2 / RF Bite / Status / RX 2",
          "label": "LNA Current",
          "tipe": "Analog",
          "rawValue": "78",
          "unit": "dBm"
        }
      ]
    }
  }
};
