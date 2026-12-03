import { haversineKm } from '@/shared/utils/geo';
import { userLocation } from '@/features/stations/data/stations';
import { AVG_CITY_KMH } from '@/features/stations/constants/stations';
import { PowerFilter, Station, StationWithDistance } from '@/features/stations/types/stations.types';

export const matchesFilter = (s: Station, f: PowerFilter) =>
  f === 'all' || (f === 'fast' ? s.powerKw >= 150 : s.powerKw >= 50 && s.powerKw < 150);

// Distância/ETA derivados das coordenadas (haversine), não números fixos.
export const withDistance = (s: Station): StationWithDistance => {
  const km = haversineKm(userLocation, s);
  return { ...s, km, eta: Math.max(1, Math.round((km / AVG_CITY_KMH) * 60)) };
};
