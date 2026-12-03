import { obterSerie } from '@/features/analytics/data/dadosAnalises';

describe('analyticsData', () => {
  it('cada período tem tamanho e valores próprios (o gráfico muda de verdade)', () => {
    const w = obterSerie('efficiency', 'week');
    const m = obterSerie('efficiency', 'month');
    const y = obterSerie('efficiency', 'year');
    expect([w.values.length, m.values.length, y.values.length]).toEqual([7, 30, 12]);
    expect(w.values).not.toEqual(m.values.slice(0, 7));
  });
  it('é determinístico', () => {
    expect(obterSerie('cost', 'month')).toEqual(obterSerie('cost', 'month'));
  });
  it('métricas diferentes geram curvas diferentes', () => {
    expect(obterSerie('energy', 'week').values).not.toEqual(obterSerie('cost', 'week').values);
  });
});
