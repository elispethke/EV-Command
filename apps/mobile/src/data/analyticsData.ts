// Dados SIMULADOS e determinísticos (mesma entrada → mesma série). Cada combinação
// métrica × período gera uma curva própria, então o gráfico muda de verdade ao trocar o filtro.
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

// mulberry32: PRNG pequeno e determinístico (testável, sem Math.random).
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COUNT: Record<Period, number> = { week: 7, month: 30, year: 12 };
const LABELS: Record<Period, string[]> = {
  week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  month: ['1', '8', '15', '22', '30'],
  year: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'],
};
const CHANGE: Record<Metric, Record<Period, number>> = {
  efficiency: { week: -6, month: -12, year: -4 },
  energy: { week: 4, month: 8, year: 11 },
  cost: { week: -3, month: -8, year: 5 },
};
// base, variação e escala por período (energia/custo somam mais em períodos longos)
const BASE: Record<Metric, { base: number; amp: number; unit: string; decimals: number; scale: Record<Period, number>; goodWhenDown: boolean }> = {
  efficiency: { base: 14.8, amp: 2.4, unit: 'kWh/100 km', decimals: 1, scale: { week: 1, month: 1, year: 1 }, goodWhenDown: true },
  energy: { base: 9, amp: 4, unit: 'kWh', decimals: 1, scale: { week: 1, month: 1.1, year: 32 }, goodWhenDown: false },
  cost: { base: 3.2, amp: 1.4, unit: '€', decimals: 2, scale: { week: 1, month: 1.1, year: 32 }, goodWhenDown: true },
};
const SEED: Record<Metric, number> = { efficiency: 11, energy: 23, cost: 37 };
const NOISE: Record<Period, number> = { week: 0.7, month: 0.38, year: 0.45 };
const PSEED: Record<Period, number> = { week: 1, month: 2, year: 3 };

export function getSeries(metric: Metric, period: Period): Series {
  const m = BASE[metric];
  const n = COUNT[period];
  const rand = rng(SEED[metric] * 100 + PSEED[period]);
  const values: number[] = [];
  for (let i = 0; i < n; i++) {
    // ondulação suave (sazonalidade) + ruído; tendência leve no sentido da variação do período
    const wave = Math.sin((i / n) * Math.PI * 2 + PSEED[period]) * 0.55;
    const noise = (rand() - 0.5) * NOISE[period];
    const trend = (CHANGE[metric][period] / 100) * (i / n - 0.5);
    const v = (m.base + m.amp * (wave + noise)) * (1 + trend) * m.scale[period];
    values.push(Number(v.toFixed(m.decimals + 1)));
  }
  const average = values.reduce((a, b) => a + b, 0) / n;
  return { values, labels: LABELS[period], unit: m.unit, decimals: m.decimals, average, changePct: CHANGE[metric][period], goodWhenDown: m.goodWhenDown };
}

export interface PeriodStats {
  chargedKwh: number; chargedChange: number;
  cost: number; costChange: number;
  distanceKm: number; distanceChange: number;
  avgRangeKm: number; whPerKm: number; regenKwh: number;
  previousEfficiency: number; currentEfficiency: number;
  breakdown: { label: string; pct: number }[];
}

export const PERIOD_STATS: Record<Period, PeriodStats> = {
  week: { chargedKwh: 74, chargedChange: 4, cost: 21.4, costChange: -3, distanceKm: 421, distanceChange: 6, avgRangeKm: 342, whPerKm: 148, regenKwh: 9.6, previousEfficiency: 15.7, currentEfficiency: 14.8, breakdown: [{ label: 'Fast', pct: 52 }, { label: 'Medium', pct: 38 }, { label: 'Other', pct: 10 }] },
  month: { chargedKwh: 324, chargedChange: 8, cost: 92.4, costChange: -8, distanceKm: 1830, distanceChange: 9, avgRangeKm: 336, whPerKm: 151, regenKwh: 41, previousEfficiency: 16.8, currentEfficiency: 14.8, breakdown: [{ label: 'Fast', pct: 56 }, { label: 'Medium', pct: 34 }, { label: 'Other', pct: 10 }] },
  year: { chargedKwh: 3890, chargedChange: 11, cost: 1118, costChange: 5, distanceKm: 21400, distanceChange: 14, avgRangeKm: 329, whPerKm: 156, regenKwh: 498, previousEfficiency: 15.4, currentEfficiency: 14.8, breakdown: [{ label: 'Fast', pct: 48 }, { label: 'Medium', pct: 41 }, { label: 'Other', pct: 11 }] },
};
