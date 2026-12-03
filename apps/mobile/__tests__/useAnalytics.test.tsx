import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useAnalytics } from '@/features/analytics/hooks/useAnalytics';
import { createQueryWrapper } from './helpers';

describe('useAnalytics', () => {
  it('carrega o mês/eficiência por padrão e deriva a comparação da mesma série', async () => {
    const { Wrapper } = createQueryWrapper();
    const { result } = await renderHook(() => useAnalytics(), { wrapper: Wrapper });
    expect(result.current.view).toBeNull();
    await waitFor(() => expect(result.current.view).not.toBeNull());
    const v = result.current.view!;
    expect([v.period, v.metric]).toEqual(['month', 'efficiency']);
    expect(v.currentEff).toBe(v.efficiency.average);
    expect(v.previousEff).toBeCloseTo(v.currentEff / (1 + v.efficiency.changePct / 100));
    expect(v.prefix).toBe('');
  });

  it('trocar período e métrica busca outra série; custo ganha o prefixo €', async () => {
    const { Wrapper } = createQueryWrapper();
    const { result } = await renderHook(() => useAnalytics(), { wrapper: Wrapper });
    await waitFor(() => expect(result.current.view).not.toBeNull());

    await act(async () => {
      result.current.setPeriod('week');
    });
    await waitFor(() => expect(result.current.view?.period).toBe('week'));
    expect(result.current.view?.series.values).toHaveLength(7);

    await act(async () => {
      result.current.setMetric('cost');
    });
    await waitFor(() => expect(result.current.view?.metric).toBe('cost'));
    expect(result.current.view?.prefix).toBe('€');
  });
});
