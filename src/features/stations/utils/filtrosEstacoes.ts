import { distanciaHaversineKm } from '@/shared/utils/geografia';
import { userLocation } from '@/features/stations/data/estacoes';
import { AVG_CITY_KMH } from '@/features/stations/constants/estacoes';
import { FiltroPotencia, Estacao, EstacaoComDistancia } from '@/features/stations/types/estacoes.tipos';

export const correspondeAoFiltro = (s: Estacao, f: FiltroPotencia) =>
  f === 'all' || (f === 'fast' ? s.powerKw >= 150 : s.powerKw >= 50 && s.powerKw < 150);

// Distância/ETA derivados das coordenadas (haversine), não números fixos.
export const comDistancia = (s: Estacao): EstacaoComDistancia => {
  const km = distanciaHaversineKm(userLocation, s);
  return { ...s, km, eta: Math.max(1, Math.round((km / AVG_CITY_KMH) * 60)) };
};
