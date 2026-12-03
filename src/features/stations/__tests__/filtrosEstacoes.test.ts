import { stations } from '@/features/stations/data/estacoes';
import { correspondeAoFiltro, comDistancia } from '@/features/stations/utils/filtrosEstacoes';

const byName = (name: string) => stations.find(s => s.name === name)!;

describe('stationFilters', () => {
  it('"all" aceita qualquer estação', () => {
    expect(stations.every(s => correspondeAoFiltro(s, 'all'))).toBe(true);
  });
  it('"fast" exige 150 kW ou mais', () => {
    expect(correspondeAoFiltro(byName('Saldanha Fast Hub'), 'fast')).toBe(true); // 150 kW, limite inclusivo
    expect(correspondeAoFiltro(byName('Belém Riverside'), 'fast')).toBe(false); // 120 kW
  });
  it('"medium" cobre de 50 kW (inclusive) até 150 kW (exclusive)', () => {
    expect(correspondeAoFiltro(byName('Campo Grande Green'), 'medium')).toBe(true); // 50 kW
    expect(correspondeAoFiltro(byName('Belém Riverside'), 'medium')).toBe(true);
    expect(correspondeAoFiltro(byName('Saldanha Fast Hub'), 'medium')).toBe(false);
  });
  it('comDistancia calcula km e ETA a partir da posição do usuário', () => {
    const s = comDistancia(byName('Saldanha Fast Hub'));
    expect(s.km).toBeGreaterThan(0);
    expect(s.km).toBeLessThan(5);
    expect(s.eta).toBeGreaterThanOrEqual(1);
  });
});
