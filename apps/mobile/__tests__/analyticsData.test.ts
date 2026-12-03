import { getSeries } from '@/features/analytics/data/analyticsData';

describe('analyticsData', () => {
  it('cada período tem tamanho e valores próprios (o gráfico muda de verdade)', () => {
    const w = getSeries('efficiency', 'week');
    const m = getSeries('efficiency', 'month');
    const y = getSeries('efficiency', 'year');
    expect([w.values.length, m.values.length, y.values.length]).toEqual([7, 30, 12]);
    expect(w.values).not.toEqual(m.values.slice(0, 7));
  });
  it('é determinístico', () => {
    expect(getSeries('cost', 'month')).toEqual(getSeries('cost', 'month'));
  });
  it('métricas diferentes geram curvas diferentes', () => {
    expect(getSeries('energy', 'week').values).not.toEqual(getSeries('cost', 'week').values);
  });
});
