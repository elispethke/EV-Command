export type Period = 'week' | 'month' | 'year';
export type Metric = 'efficiency' | 'energy' | 'cost';

export interface Series {
  values: number[];
  labels: string[];
  unit: string;
  decimals: number;
  average: number;
  changePct: number;
  goodWhenDown: boolean;
}

export interface PeriodStats {
  chargedKwh: number;
  chargedChange: number;
  cost: number;
  costChange: number;
  distanceKm: number;
  distanceChange: number;
  avgRangeKm: number;
  whPerKm: number;
  regenKwh: number;
  previousEfficiency: number;
  currentEfficiency: number;
  breakdown: { kind: 'fast' | 'medium' | 'other'; pct: number }[];
}
