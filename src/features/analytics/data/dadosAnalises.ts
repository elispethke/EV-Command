// Dados SIMULADOS e determinísticos (mesma entrada → mesma série). Cada combinação
// métrica × período gera uma curva própria, então o gráfico muda de verdade ao trocar o filtro.
import { mulberry32 } from '@/shared/utils/aleatorio';
import { Metrica, Periodo, EstatisticasPeriodo, Serie } from '@/features/analytics/types/analises.tipos';

const COUNT: Record<Periodo, number> = { week: 7, month: 30, year: 12 };
const LABELS: Record<Periodo, string[]> = {
  week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  month: ['1', '8', '15', '22', '30'],
  year: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'],
};
const CHANGE: Record<Metrica, Record<Periodo, number>> = {
  efficiency: { week: -6, month: -12, year: -4 },
  energy: { week: 4, month: 8, year: 11 },
  cost: { week: -3, month: -8, year: 5 },
};
// base, variação e escala por período (energia/custo somam mais em períodos longos)
const BASE: Record<
  Metrica,
  { base: number; amp: number; unit: string; decimals: number; scale: Record<Periodo, number>; goodWhenDown: boolean }
> = {
  efficiency: { base: 14.8, amp: 2.4, unit: 'kWh/100 km', decimals: 1, scale: { week: 1, month: 1, year: 1 }, goodWhenDown: true },
  energy: { base: 9, amp: 4, unit: 'kWh', decimals: 1, scale: { week: 1, month: 1.1, year: 32 }, goodWhenDown: false },
  cost: { base: 3.2, amp: 1.4, unit: '€', decimals: 2, scale: { week: 1, month: 1.1, year: 32 }, goodWhenDown: true },
};
const SEED: Record<Metrica, number> = { efficiency: 11, energy: 23, cost: 37 };
const NOISE: Record<Periodo, number> = { week: 0.7, month: 0.38, year: 0.45 };
const PSEED: Record<Periodo, number> = { week: 1, month: 2, year: 3 };

export function obterSerie(metric: Metrica, period: Periodo): Serie {
  const m = BASE[metric];
  const n = COUNT[period];
  const rand = mulberry32(SEED[metric] * 100 + PSEED[period]);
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
  return {
    values,
    labels: LABELS[period],
    unit: m.unit,
    decimals: m.decimals,
    average,
    changePct: CHANGE[metric][period],
    goodWhenDown: m.goodWhenDown,
  };
}

export const PERIOD_STATS: Record<Periodo, EstatisticasPeriodo> = {
  week: {
    chargedKwh: 74,
    chargedChange: 4,
    cost: 21.4,
    costChange: -3,
    distanceKm: 421,
    distanceChange: 6,
    avgRangeKm: 342,
    whPerKm: 148,
    regenKwh: 9.6,
    previousEfficiency: 15.7,
    currentEfficiency: 14.8,
    breakdown: [
      { kind: 'fast', pct: 52 },
      { kind: 'medium', pct: 38 },
      { kind: 'other', pct: 10 },
    ],
  },
  month: {
    chargedKwh: 324,
    chargedChange: 8,
    cost: 92.4,
    costChange: -8,
    distanceKm: 1830,
    distanceChange: 9,
    avgRangeKm: 336,
    whPerKm: 151,
    regenKwh: 41,
    previousEfficiency: 16.8,
    currentEfficiency: 14.8,
    breakdown: [
      { kind: 'fast', pct: 56 },
      { kind: 'medium', pct: 34 },
      { kind: 'other', pct: 10 },
    ],
  },
  year: {
    chargedKwh: 3890,
    chargedChange: 11,
    cost: 1118,
    costChange: 5,
    distanceKm: 21400,
    distanceChange: 14,
    avgRangeKm: 329,
    whPerKm: 156,
    regenKwh: 498,
    previousEfficiency: 15.4,
    currentEfficiency: 14.8,
    breakdown: [
      { kind: 'fast', pct: 48 },
      { kind: 'medium', pct: 41 },
      { kind: 'other', pct: 11 },
    ],
  },
};
