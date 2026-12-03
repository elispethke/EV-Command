import { useMemo, useState } from 'react';
import { colors } from '@/shared/theme';
import { METRICS } from '@/features/analytics/constants/analytics';
import { PERIOD_STATS, getSeries } from '@/features/analytics/data/analyticsData';
import { Metric, Period } from '@/features/analytics/types/analytics.types';

// Filtros (período × métrica) e tudo que deriva deles. O gráfico, o número grande e a comparação
// saem da mesma série, então ficam sempre consistentes entre si.
export function useAnalytics() {
  const [period, setPeriod] = useState<Period>('month');
  const [metric, setMetric] = useState<Metric>('efficiency');
  const series = useMemo(() => getSeries(metric, period), [metric, period]);
  const stats = PERIOD_STATS[period];
  const eff = useMemo(() => getSeries('efficiency', period), [period]);
  const currentEff = eff.average;
  const previousEff = currentEff / (1 + eff.changePct / 100);
  const color = METRICS.find((m) => m.value === metric)?.color ?? colors.primary;
  const prefix = metric === 'cost' ? '€' : '';

  return { period, setPeriod, metric, setMetric, series, stats, currentEff, previousEff, color, prefix };
}
