// Dados de exemplo da fundação (M1). Nos próximos milestones cada bloco vem da API FastAPI
// (TanStack Query) e este arquivo some. Dados SIMULADOS: nenhum veículo real é consultado.
export type PowerCategory = 'fast' | 'medium' | 'slow';

export interface Station {
  id: string;
  name: string;
  distanceKm: number;
  etaMin: number;
  pricePerKwh: number;
  powerKw: number;
  available: boolean;
  x: number; // posição normalizada no mapa estilizado
  y: number;
}

export const vehicle = {
  name: 'My EV',
  batteryPct: 78,
  rangeKm: 320,
  connected: true,
  consumptionKwhPer100: 14.8,
  consumptionChangePct: -12,
  weeklyBars: [3, 4, 4, 6, 8, 7, 9, 11, 13, 14, 12, 15, 17, 19],
};

export const stations: Station[] = [
  { id: 's1', name: 'EV Go Station', distanceKm: 2.4, etaMin: 5, pricePerKwh: 0.42, powerKw: 150, available: true, x: 18, y: 18 },
  { id: 's2', name: 'ChargeHub', distanceKm: 3.8, etaMin: 7, pricePerKwh: 0.38, powerKw: 250, available: true, x: 74, y: 30 },
  { id: 's3', name: 'Volt Point', distanceKm: 5.1, etaMin: 10, pricePerKwh: 0.35, powerKw: 90, available: false, x: 34, y: 66 },
  { id: 's4', name: 'GreenCharge', distanceKm: 6.7, etaMin: 13, pricePerKwh: 0.31, powerKw: 50, available: true, x: 80, y: 70 },
];

export const route = {
  origin: 'Current location',
  destination: 'Lisbon, PT',
  distanceKm: 428,
  durationLabel: '5h 12m',
  arrivalBatteryPct: 62,
  chargingStops: 2,
  path: [{ x: 6, y: 16 }, { x: 24, y: 34 }, { x: 40, y: 38 }, { x: 52, y: 54 }, { x: 66, y: 66 }, { x: 80, y: 60 }, { x: 94, y: 36 }],
  stops: [{ id: 'r1', x: 40, y: 38 }, { id: 'r2', x: 66, y: 66 }],
};

export const chargingSession = {
  socPct: 78,
  powerKw: 11,
  timeTo100: '1h 24m',
  rangeAddedKm: 68,
  history: [{ id: 'h1', date: 'Mar 12, 2025', energyKwh: 34.2, cost: 14.36 }],
};

export const analytics = {
  consumption: 14.8,
  changePct: -12,
  series: [13.2, 14.1, 14.6, 13.4, 12.8, 13.9, 15.1, 14.2, 13.8, 14.9, 15.6, 14.4, 13.9, 14.8, 14.2, 13.6, 13.1, 14.0, 14.9, 14.4],
  xLabels: ['Mar 1', 'Mar 8', 'Mar 15', 'Mar 22', 'Mar 29'],
  totalChargedKwh: 324,
  totalChargedChangePct: 8,
  totalCost: 62.4,
  totalCostChangePct: -8,
  totalDistanceKm: 421,
  totalDistanceChangePct: 6,
  breakdown: [
    { label: 'Fast', pct: 56 },
    { label: 'Medium', pct: 34 },
    { label: 'Other', pct: 10 },
  ],
};

export const profile = { name: 'Elis Demo', email: 'demo@evcommand.app' };
