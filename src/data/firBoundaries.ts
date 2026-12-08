export type FirId = "jakarta" | "makassar";

export interface FirBoundary {
  id: FirId;
  icao: string;
  name: string;
  officialName: string;
  verticalLimits: string;
  color: string;
  fillColor: string;
  labelCoords: [number, number];
  /** Polygon vertices in [latitude, longitude] order. */
  coordinates: [number, number][];
}

export const FIR_BOUNDARIES: FirBoundary[] = [
  {
    id: "jakarta",
    icao: "WIIF",
    name: "Jakarta FIR",
    officialName: "Jakarta Flight Information Region",
    verticalLimits: "GND – FL600",
    color: "#0284C7",
    fillColor: "#0284C7",
    labelCoords: [-3.4, 102.2],
    coordinates: [
      [6.0, 92.0],
      [6.0, 97.5],
      [1.65, 102.1667],
      [1.2167, 103.5],
      [1.2, 103.9167],
      [1.4892, 104.5781],
      [2.3, 104.7667],
      [3.5, 105.5],
      [4.9844, 107.9236],
      [5.0033, 108.0256],
      [4.95, 108.2719],
      [2.8472, 109.2747],
      [2.0, 109.65],
      [1.15, 110.5],
      [1.45, 111.5],
      [1.2167, 113.5833],
      [-3.0, 110.3833],
      [-8.3333, 110.3833],
      [-12.0, 114.5],
      [-12.0, 107.0],
      [-2.0, 92.0],
    ],
  },
  {
    id: "makassar",
    icao: "WAAF",
    name: "Makassar FIR",
    officialName: "Ujung Pandang (Makassar) Flight Information Region",
    verticalLimits: "GND – FL600",
    color: "#6366F1",
    fillColor: "#6366F1",
    labelCoords: [-2.6, 124.5],
    coordinates: [
      [1.2167, 113.5833],
      [1.6, 115.0],
      [4.2, 116.5],
      [4.0, 118.0],
      [4.0, 132.5333],
      [3.5, 133.0],
      [3.5, 141.0],
      [-6.3206, 141.0],
      [-6.8928, 141.0183],
      [-9.6167, 141.0333],
      [-9.8333, 141.0],
      [-9.8333, 139.6667],
      [-7.0, 135.0],
      [-9.3333, 126.8333],
      [-12.0, 123.3333],
      [-12.0, 114.5],
      [-8.3333, 110.3833],
      [-3.0, 110.3833],
    ],
  },
];
