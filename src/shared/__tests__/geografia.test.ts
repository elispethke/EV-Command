import { distanciaHaversineKm, indiceMaisProximo } from '@/shared/utils/geografia';

describe('geo', () => {
  it('haversine: Porto → Lisboa em linha reta ≈ 274 km', () => {
    const km = distanciaHaversineKm({ latitude: 41.1579, longitude: -8.6291 }, { latitude: 38.7223, longitude: -9.1393 });
    expect(km).toBeGreaterThan(270);
    expect(km).toBeLessThan(278);
  });
  it('mesmo ponto = 0 km', () => {
    expect(distanciaHaversineKm({ latitude: 1, longitude: 2 }, { latitude: 1, longitude: 2 })).toBe(0);
  });
  it('indiceMaisProximo encontra o ponto mais próximo', () => {
    const pts = [
      { latitude: 0, longitude: 0 },
      { latitude: 10, longitude: 10 },
      { latitude: 20, longitude: 20 },
    ];
    expect(indiceMaisProximo(pts, { latitude: 11, longitude: 9 })).toBe(1);
  });
});
