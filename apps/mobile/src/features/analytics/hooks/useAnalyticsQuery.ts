import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { analyticsKeys, fetchAnalytics } from '@/features/analytics/services/analyticsService';
import { Metric, Period } from '@/features/analytics/types/analytics.types';

// keepPreviousData: ao trocar o filtro o gráfico anterior fica na tela até o novo chegar,
// então a transição animada entre curvas continua suave (sem piscar um loading).
export const useAnalyticsQuery = (metric: Metric, period: Period) =>
  useQuery({
    queryKey: analyticsKeys.detail(metric, period),
    queryFn: () => fetchAnalytics(metric, period),
    placeholderData: keepPreviousData,
  });
