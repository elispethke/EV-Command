export type Periodo = 'week' | 'month' | 'year';
export type Metrica = 'efficiency' | 'energy' | 'cost';

export interface Serie {
  values: number[];
  labels: string[];
  unit: string;
  decimals: number;
  average: number;
  changePct: number;
  goodWhenDown: boolean;
}

export interface EstatisticasPeriodo {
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
