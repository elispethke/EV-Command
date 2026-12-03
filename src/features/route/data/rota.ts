import { indiceMaisProximo } from '@/shared/utils/geografia';
import { ROUTE_COORDS, ROUTE_DISTANCE_KM, ROUTE_DURATION_MIN } from './geometriaRota';

// Dados SIMULADOS: a rota é geometria salva estática (ver routeGeometry.ts); nenhum serviço de rotas é consultado.
const toLatLng = ([latitude, longitude]: readonly [number, number]) => ({ latitude, longitude });
export const routePath = ROUTE_COORDS.map(toLatLng);

// Paradas de recarga ao longo da rota: pontos reais da polilinha mais próximos de cada cidade.
const stopFor = (id: string, name: string, city: { latitude: number; longitude: number }, minutes: number) => ({
  id,
  name,
  minutes,
  ...routePath[indiceMaisProximo(routePath, city)],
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
