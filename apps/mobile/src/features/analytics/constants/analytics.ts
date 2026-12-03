import { colors } from '@/shared/theme';
import { Metric, Period } from '@/features/analytics/types/analytics.types';

export const PERIODS = [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;

export const METRICS: { value: Metric; label: string; color: string }[] = [
  { value: 'efficiency', label: 'Efficiency', color: colors.primary },
  { value: 'energy', label: 'Energy', color: colors.energy },
  { value: 'cost', label: 'Cost', color: colors.navigation },
];

export const PERIOD_NAME: Record<Period, string> = { week: 'week', month: 'month', year: 'year' };
