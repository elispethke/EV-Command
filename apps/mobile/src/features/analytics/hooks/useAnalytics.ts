import { useState } from 'react';
import { colors } from '@/shared/theme';
import { METRICS } from '@/features/analytics/constants/analytics';
import { AnalyticsData } from '@/features/analytics/services/analyticsService';
import { Metric, Period } from '@/features/analytics/types/analytics.types';
import { useAnalyticsQuery } from './useAnalyticsQuery';

export interface AnalyticsView extends AnalyticsData {
  currentEff: number;
  previousEff: number;
  color: string;
  prefix: string;
}

// Filtros (período × métrica) e tudo que deriva deles. O gráfico, o número grande e a comparação
// saem da mesma resposta, então ficam sempre consistentes entre si.
export function useAnalytics() {
  const [period, setPeriod] = useState<Period>('month');
  const [metric, setMetric] = useState<Metric>('efficiency');
  const { data, isLoading, isError, refetch } = useAnalyticsQuery(metric, period);

  // Enquanto a nova resposta não chega, `data` ainda é a anterior: rótulos e cores seguem os dados exibidos.
  const view: AnalyticsView | null = data
    ? {
        ...data,
        currentEff: data.efficiency.average,
        previousEff: data.efficiency.average / (1 + data.efficiency.changePct / 100),
        color: METRICS.find(m => m.value === data.metric)?.color ?? colors.primary,
        prefix: data.metric === 'cost' ? '€' : '',
      }
    : null;

  return { period, setPeriod, metric, setMetric, view, isLoading, isError, refetch };
}
