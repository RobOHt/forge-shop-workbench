/**
 * Exact Forge Automation Standard Tool Library and Material Catalog
 * Captured live from https://www.forgejobshop.com/docs/tool-library and
 * https://www.forgejobshop.com/assets/finishes-HBOaNcBp.js (2026-12-21/22).
 */

export interface EndmillSpec {
  id: string;
  series: '3xD' | '5xD' | '8xD' | 'ball' | 'bull_nose';
  fractional: string;
  diameterIn: number;
  reachIn: number;
  diameterMm: number;
  reachMm: number;
  cornerRadiusIn?: number;
  cornerRadiusMm?: number;
  flutes: number;
  /** Relative cycle-time penalty compared to 3xD standard endmill */
  cycleMultiplier: number;
}

export interface MetricThreadSpec {
  size: string; // e.g., "M6"
  label: string;
  nominalMm: number;
  pitchMm: number;
  tapDrillMm: number;
  maxDepthMm: number; // Forge 3xD thread mill limit
}

export interface MaterialSpec {
  id: string;
  label: string;
  shortLabel: string;
  category: 'aluminum' | 'stainless' | 'steel' | 'copper_brass' | 'plastic';
  /** Verified real engineering density in g/mm^3 */
  trueDensityGPerMm3: number;
  /** Density currently shipped in forgejobshop.com finishes-HBOaNcBp.js */
  forgeLiveDensityGPerMm3: number;
  /** Recommended SFM for carbide endmill (approximate shop baseline) */
  sfm: number;
  /** Chip load multiplier vs 6061 Aluminum */
  machinabilityFactor: number;
}

export const FORGE_ENVELOPE = {
  minIn: [0.125, 0.125, 0.125] as [number, number, number],
  minMm: [3.175, 3.175, 3.175] as [number, number, number],
  /** Listed on https://www.forgejobshop.com/about */
  aboutMaxIn: [24, 12, 4] as [number, number, number],
  aboutMaxMm: [609.6, 304.8, 101.6] as [number, number, number],
  /** Shown live on /submit TOO_BIG rejection card */
  submitErrorMaxIn: [24, 14, 4] as [number, number, number],
  submitErrorMaxMm: [609.6, 355.6, 101.6] as [number, number, number],
  defaultToleranceIn: 0.005,
  tightToleranceIn: 0.001,
  heavyShippingThresholdLb: 150,
  heavyShippingFeeUsd: 500,
  partMarkingUsdPerUnit: 2.0,
};

export const FORGE_FLAT_ENDMILLS_3XD: EndmillSpec[] = [
  { id: 'em-3xd-1_32', series: '3xD', fractional: '1/32"', diameterIn: 0.0313, reachIn: 0.093, diameterMm: 0.79, reachMm: 2.36, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-1_16', series: '3xD', fractional: '1/16"', diameterIn: 0.0625, reachIn: 0.187, diameterMm: 1.59, reachMm: 4.75, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-5_64', series: '3xD', fractional: '5/64"', diameterIn: 0.0781, reachIn: 0.25, diameterMm: 1.98, reachMm: 6.35, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-3_32', series: '3xD', fractional: '3/32"', diameterIn: 0.0938, reachIn: 0.344, diameterMm: 2.38, reachMm: 8.74, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-1_8', series: '3xD', fractional: '1/8"', diameterIn: 0.125, reachIn: 0.5, diameterMm: 3.18, reachMm: 12.7, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-3_16', series: '3xD', fractional: '3/16"', diameterIn: 0.1875, reachIn: 0.625, diameterMm: 4.76, reachMm: 15.88, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-1_4', series: '3xD', fractional: '1/4"', diameterIn: 0.25, reachIn: 0.75, diameterMm: 6.35, reachMm: 19.05, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-3_8', series: '3xD', fractional: '3/8"', diameterIn: 0.375, reachIn: 0.875, diameterMm: 9.53, reachMm: 22.23, flutes: 3, cycleMultiplier: 1.0 },
  { id: 'em-3xd-1_2', series: '3xD', fractional: '1/2"', diameterIn: 0.5, reachIn: 1.25, diameterMm: 12.7, reachMm: 31.75, flutes: 3, cycleMultiplier: 1.0 },
];

export const FORGE_FLAT_ENDMILLS_5XD: EndmillSpec[] = [
  { id: 'em-5xd-1_32', series: '5xD', fractional: '1/32"', diameterIn: 0.031, reachIn: 0.156, diameterMm: 0.79, reachMm: 3.96, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-1_16', series: '5xD', fractional: '1/16"', diameterIn: 0.063, reachIn: 0.312, diameterMm: 1.6, reachMm: 7.92, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-5_64', series: '5xD', fractional: '5/64"', diameterIn: 0.078, reachIn: 0.406, diameterMm: 1.98, reachMm: 10.31, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-3_32', series: '5xD', fractional: '3/32"', diameterIn: 0.094, reachIn: 0.5, diameterMm: 2.39, reachMm: 12.7, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-1_8', series: '5xD', fractional: '1/8"', diameterIn: 0.125, reachIn: 0.75, diameterMm: 3.18, reachMm: 19.05, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-3_16', series: '5xD', fractional: '3/16"', diameterIn: 0.188, reachIn: 1.0, diameterMm: 4.78, reachMm: 25.4, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-1_4', series: '5xD', fractional: '1/4"', diameterIn: 0.25, reachIn: 1.375, diameterMm: 6.35, reachMm: 34.93, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-3_8', series: '5xD', fractional: '3/8"', diameterIn: 0.375, reachIn: 2.125, diameterMm: 9.53, reachMm: 53.98, flutes: 3, cycleMultiplier: 1.45 },
  { id: 'em-5xd-1_2', series: '5xD', fractional: '1/2"', diameterIn: 0.5, reachIn: 2.75, diameterMm: 12.7, reachMm: 69.85, flutes: 3, cycleMultiplier: 1.45 },
];

export const FORGE_FLAT_ENDMILLS_8XD: EndmillSpec[] = [
  { id: 'em-8xd-1_32', series: '8xD', fractional: '1/32"', diameterIn: 0.031, reachIn: 0.25, diameterMm: 0.79, reachMm: 6.35, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-1_16', series: '8xD', fractional: '1/16"', diameterIn: 0.063, reachIn: 0.5, diameterMm: 1.6, reachMm: 12.7, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-5_64', series: '8xD', fractional: '5/64"', diameterIn: 0.078, reachIn: 0.625, diameterMm: 1.98, reachMm: 15.88, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-3_32', series: '8xD', fractional: '3/32"', diameterIn: 0.094, reachIn: 0.75, diameterMm: 2.39, reachMm: 19.05, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-1_8', series: '8xD', fractional: '1/8"', diameterIn: 0.125, reachIn: 1.0, diameterMm: 3.18, reachMm: 25.4, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-3_16', series: '8xD', fractional: '3/16"', diameterIn: 0.188, reachIn: 1.5, diameterMm: 4.78, reachMm: 38.1, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-1_4', series: '8xD', fractional: '1/4"', diameterIn: 0.25, reachIn: 2.125, diameterMm: 6.35, reachMm: 53.98, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-3_8', series: '8xD', fractional: '3/8"', diameterIn: 0.375, reachIn: 3.125, diameterMm: 9.53, reachMm: 79.38, flutes: 3, cycleMultiplier: 2.15 },
  { id: 'em-8xd-1_2', series: '8xD', fractional: '1/2"', diameterIn: 0.5, reachIn: 4.25, diameterMm: 12.7, reachMm: 107.95, flutes: 3, cycleMultiplier: 2.15 },
];

export const FORGE_BULL_NOSE_ENDMILLS: EndmillSpec[] = [
  { id: 'bn-1_32', series: 'bull_nose', fractional: '1/32"', diameterIn: 0.031, reachIn: 0.093, diameterMm: 0.79, reachMm: 2.36, cornerRadiusIn: 0.01, cornerRadiusMm: 0.25, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-1_16', series: 'bull_nose', fractional: '1/16"', diameterIn: 0.063, reachIn: 0.187, diameterMm: 1.6, reachMm: 4.75, cornerRadiusIn: 0.01, cornerRadiusMm: 0.25, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-5_64', series: 'bull_nose', fractional: '5/64"', diameterIn: 0.078, reachIn: 0.25, diameterMm: 1.98, reachMm: 6.35, cornerRadiusIn: 0.01, cornerRadiusMm: 0.25, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-3_32', series: 'bull_nose', fractional: '3/32"', diameterIn: 0.094, reachIn: 0.344, diameterMm: 2.39, reachMm: 8.74, cornerRadiusIn: 0.02, cornerRadiusMm: 0.51, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-1_8', series: 'bull_nose', fractional: '1/8"', diameterIn: 0.125, reachIn: 0.5, diameterMm: 3.18, reachMm: 12.7, cornerRadiusIn: 0.02, cornerRadiusMm: 0.51, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-3_16', series: 'bull_nose', fractional: '3/16"', diameterIn: 0.188, reachIn: 0.625, diameterMm: 4.78, reachMm: 15.88, cornerRadiusIn: 0.03, cornerRadiusMm: 0.76, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-1_4', series: 'bull_nose', fractional: '1/4"', diameterIn: 0.25, reachIn: 0.75, diameterMm: 6.35, reachMm: 19.05, cornerRadiusIn: 0.03, cornerRadiusMm: 0.76, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-3_8', series: 'bull_nose', fractional: '3/8"', diameterIn: 0.375, reachIn: 0.875, diameterMm: 9.53, reachMm: 22.23, cornerRadiusIn: 0.03, cornerRadiusMm: 0.76, flutes: 4, cycleMultiplier: 1.1 },
  { id: 'bn-1_2', series: 'bull_nose', fractional: '1/2"', diameterIn: 0.5, reachIn: 1.0, diameterMm: 12.7, reachMm: 25.4, cornerRadiusIn: 0.03, cornerRadiusMm: 0.76, flutes: 4, cycleMultiplier: 1.1 },
];

export const ALL_FLAT_ENDMILLS: EndmillSpec[] = [
  ...FORGE_FLAT_ENDMILLS_3XD,
  ...FORGE_FLAT_ENDMILLS_5XD,
  ...FORGE_FLAT_ENDMILLS_8XD,
];

export const FORGE_DRILL_RANGE = {
  minDiameterMm: 0.5,
  maxDiameterMm: 10.0,
  stepMm: 0.1,
  maxDepthRatio: 8.0, // 8xD max standard drill depth
};

export const FORGE_REAMER_RANGE = {
  minDiameterIn: 0.0585,
  maxDiameterIn: 0.5,
  stepIn: 0.0005,
  minDiameterMm: 1.486,
  maxDiameterMm: 12.7,
};

export const FORGE_METRIC_THREAD_MILLS: MetricThreadSpec[] = [
  { size: 'M1.6', label: 'M1.6 x 0.35mm', nominalMm: 1.6, pitchMm: 0.35, tapDrillMm: 1.25, maxDepthMm: 4.8 },
  { size: 'M2', label: 'M2 x 0.4mm', nominalMm: 2.0, pitchMm: 0.4, tapDrillMm: 1.6, maxDepthMm: 6.0 },
  { size: 'M3', label: 'M3 x 0.5mm', nominalMm: 3.0, pitchMm: 0.5, tapDrillMm: 2.5, maxDepthMm: 9.0 },
  { size: 'M4', label: 'M4 x 0.7mm', nominalMm: 4.0, pitchMm: 0.7, tapDrillMm: 3.3, maxDepthMm: 12.0 },
  { size: 'M5', label: 'M5 x 0.8mm', nominalMm: 5.0, pitchMm: 0.8, tapDrillMm: 4.2, maxDepthMm: 15.0 },
  { size: 'M6', label: 'M6 x 1.0mm', nominalMm: 6.0, pitchMm: 1.0, tapDrillMm: 5.0, maxDepthMm: 18.0 },
  { size: 'M8', label: 'M8 x 1.25mm', nominalMm: 8.0, pitchMm: 1.25, tapDrillMm: 6.8, maxDepthMm: 24.0 },
  { size: 'M10', label: 'M10 x 1.5mm', nominalMm: 10.0, pitchMm: 1.5, tapDrillMm: 8.5, maxDepthMm: 30.0 },
  { size: 'M12', label: 'M12 x 1.75mm', nominalMm: 12.0, pitchMm: 1.75, tapDrillMm: 10.25, maxDepthMm: 36.0 },
];

export const FORGE_MATERIALS: MaterialSpec[] = [
  { id: 'alum6061', label: '6061 Aluminum', shortLabel: '6061 Alum', category: 'aluminum', trueDensityGPerMm3: 0.0027, forgeLiveDensityGPerMm3: 0.0027, sfm: 900, machinabilityFactor: 1.0 },
  { id: 'alum7075', label: '7075 Aluminum', shortLabel: '7075 Alum', category: 'aluminum', trueDensityGPerMm3: 0.00281, forgeLiveDensityGPerMm3: 0.00281, sfm: 800, machinabilityFactor: 0.92 },
  { id: 'alummic6', label: 'MIC-6 Aluminum', shortLabel: 'MIC-6 Alum', category: 'aluminum', trueDensityGPerMm3: 0.0027, forgeLiveDensityGPerMm3: 0.0027, sfm: 850, machinabilityFactor: 0.95 },
  { id: 'ssteel303', label: '303 SUS', shortLabel: '303 SUS', category: 'stainless', trueDensityGPerMm3: 0.008, forgeLiveDensityGPerMm3: 0.008, sfm: 320, machinabilityFactor: 0.48 },
  { id: 'ssteel304', label: '304 SUS', shortLabel: '304 SUS', category: 'stainless', trueDensityGPerMm3: 0.00793, forgeLiveDensityGPerMm3: 0.00793, sfm: 240, machinabilityFactor: 0.36 },
  { id: 'ssteel316', label: '316 SUS', shortLabel: '316 SUS', category: 'stainless', trueDensityGPerMm3: 0.008, forgeLiveDensityGPerMm3: 0.008, sfm: 220, machinabilityFactor: 0.34 },
  { id: 'ssteel174h900', label: '17-4 Stainless, H900', shortLabel: '17-4 H900', category: 'stainless', trueDensityGPerMm3: 0.00781, forgeLiveDensityGPerMm3: 0.00781, sfm: 180, machinabilityFactor: 0.28 },
  { id: 'steel4140ph', label: '4140 Steel, Prehard', shortLabel: '4140 PH', category: 'steel', trueDensityGPerMm3: 0.00785, forgeLiveDensityGPerMm3: 0.00785, sfm: 280, machinabilityFactor: 0.42 },
  { id: 'brass360', label: '360 Brass', shortLabel: '360 Brass', category: 'copper_brass', trueDensityGPerMm3: 0.0085, forgeLiveDensityGPerMm3: 0.0085, sfm: 750, machinabilityFactor: 1.15 },
  { id: 'abs', label: 'ABS', shortLabel: 'ABS', category: 'plastic', trueDensityGPerMm3: 0.0011, forgeLiveDensityGPerMm3: 0.0011, sfm: 1000, machinabilityFactor: 1.2 },
  // LIVE VERIFIED BUG on forgejobshop.com/assets/finishes-HBOaNcBp.js: acetal is 83e-5 (0.00083 g/mm^3 = 0.83 g/cm^3) instead of POM ~1.41 g/cm^3 (0.00141 g/mm^3)!
  { id: 'acetal', label: 'Acetal (Delrin / POM)', shortLabel: 'Acetal', category: 'plastic', trueDensityGPerMm3: 0.00141, forgeLiveDensityGPerMm3: 0.00083, sfm: 1000, machinabilityFactor: 1.25 },
  { id: 'peek', label: 'PEEK', shortLabel: 'PEEK', category: 'plastic', trueDensityGPerMm3: 0.00126, forgeLiveDensityGPerMm3: 0.00126, sfm: 650, machinabilityFactor: 0.85 },
];

export const FORGE_FINISHING_VENDORS = [
  { id: 'iso', name: 'ISO Anodizing', processes: ['Black Ano II', 'Clear Ano II', 'Black Ano III', 'Red Ano II'], cutoffHourLocal: 15 },
  { id: 'west_tech', name: 'West Tech', processes: ['Chem Film - Clear', 'Chem Film - Yellow', 'Passivated'], cutoffHourLocal: 14 },
  { id: 'ampere', name: 'Ampere Finishing', processes: ['Electroless Nickel', 'Black Oxide'], cutoffHourLocal: 15 },
  { id: 'en_tech', name: 'EN Technologies', processes: ['Electroless Nickel', 'Black Ano III + PTFE'], cutoffHourLocal: 16 },
] as const;

export function getMaterialById(id: string): MaterialSpec {
  return FORGE_MATERIALS.find((m) => m.id === id) ?? FORGE_MATERIALS[0];
}
