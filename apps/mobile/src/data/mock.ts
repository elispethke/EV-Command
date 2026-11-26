// Dados de exemplo da fundação (M1). Nos próximos milestones cada bloco vem da API FastAPI
// (TanStack Query) e este arquivo some. Dados SIMULADOS: nenhum veículo real é consultado.
export type PowerCategory = 'fast' | 'medium' | 'slow';

export interface Station {
  id: string;
  name: string;
  address: string;
  pricePerKwh: number;
  powerKw: number;
  available: boolean;
  latitude: number;
  longitude: number;
}

// Posição simulada do usuário (Lisboa, Marquês de Pombal). Distância e ETA são calculados a partir dela.
export const userLocation = { latitude: 38.7253, longitude: -9.1500 };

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
  { id: 's1', name: 'Saldanha Fast Hub', address: 'Av. da República, Lisboa', pricePerKwh: 0.42, powerKw: 150, available: true, latitude: 38.7351, longitude: -9.1450 },
  { id: 's2', name: 'Rossio ChargePoint', address: 'Praça da Figueira, Lisboa', pricePerKwh: 0.38, powerKw: 250, available: true, latitude: 38.7140, longitude: -9.1385 },
  { id: 's3', name: 'Alcântara Volt', address: 'Rua da Cozinha Económica, Lisboa', pricePerKwh: 0.35, powerKw: 90, available: false, latitude: 38.7040, longitude: -9.1773 },
  { id: 's4', name: 'Campo Grande Green', address: 'Campo Grande, Lisboa', pricePerKwh: 0.31, powerKw: 50, available: true, latitude: 38.7603, longitude: -9.1568 },
  { id: 's5', name: 'Parque das Nações Ultra', address: 'Alameda dos Oceanos, Lisboa', pricePerKwh: 0.45, powerKw: 350, available: true, latitude: 38.7676, longitude: -9.0943 },
  { id: 's6', name: 'Belém Riverside', address: 'Av. da Índia, Lisboa', pricePerKwh: 0.36, powerKw: 120, available: true, latitude: 38.6968, longitude: -9.2060 },
];

import { ROUTE_COORDS, ROUTE_DISTANCE_KM, ROUTE_DURATION_MIN } from './routeGeometry';
import { nearestIndex } from '../utils/geo';

const toLatLng = ([latitude, longitude]: readonly [number, number]) => ({ latitude, longitude });
export const routePath = ROUTE_COORDS.map(toLatLng);

// Paradas de recarga ao longo da rota: pontos reais da polilinha mais próximos de cada cidade.
const stopFor = (id: string, name: string, city: { latitude: number; longitude: number }, minutes: number) => ({
  id, name, minutes, ...routePath[nearestIndex(routePath, city)],
});
const CHARGE_MIN = 25;

export const route = {
  origin: 'Porto, PT',
  destination: 'Lisbon, PT',
  distanceKm: ROUTE_DISTANCE_KM,
  durationMin: ROUTE_DURATION_MIN + CHARGE_MIN,
  durationLabel: `${Math.floor((ROUTE_DURATION_MIN + CHARGE_MIN) / 60)}h ${(ROUTE_DURATION_MIN + CHARGE_MIN) % 60}m`,
  arrivalBatteryPct: 41,
  chargingStops: 1,
  stops: [stopFor('r1', 'Leiria Ultra Charge', { latitude: 39.7437, longitude: -8.8071 }, CHARGE_MIN)],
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
