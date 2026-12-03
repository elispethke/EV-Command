import { mockRequest } from '@/services/api';
import { PERIOD_STATS, getSeries } from '@/features/analytics/data/analyticsData';
import { Metric, Period, PeriodStats, Series } from '@/features/analytics/types/analytics.types';

export interface AnalyticsData {
  metric: Metric;
  period: Period;
  series: Series;
  efficiency: Series; // base da comparação "este período × anterior"
  stats: PeriodStats;
}

export const analyticsKeys = { detail: (metric: Metric, period: Period) => ['analytics', metric, period] as const };

// Hoje lê os dados simulados; com uma API real, só o corpo desta função muda.
export const fetchAnalytics = (metric: Metric, period: Period): Promise<AnalyticsData> =>
  mockRequest(() => ({
    metric,
    period,
    series: getSeries(metric, period),
    efficiency: getSeries('efficiency', period),
    stats: PERIOD_STATS[period],
  }));
