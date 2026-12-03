import { TranslationKey } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { Metrica, Periodo } from '@/features/analytics/types/analises.tipos';

export const PERIODS: { value: Periodo; labelKey: TranslationKey }[] = [
  { value: 'week', labelKey: 'analytics.periods.week' },
  { value: 'month', labelKey: 'analytics.periods.month' },
  { value: 'year', labelKey: 'analytics.periods.year' },
];

export const METRICS: { value: Metrica; labelKey: TranslationKey; color: string }[] = [
  { value: 'efficiency', labelKey: 'analytics.metrics.efficiency', color: colors.primary },
  { value: 'energy', labelKey: 'analytics.metrics.energy', color: colors.energy },
  { value: 'cost', labelKey: 'analytics.metrics.cost', color: colors.navigation },
];

export const PERIOD_NAME_KEYS: Record<Periodo, TranslationKey> = {
  week: 'analytics.periodNames.week',
  month: 'analytics.periodNames.month',
  year: 'analytics.periodNames.year',
};

export const BREAKDOWN_KEYS: Record<'fast' | 'medium' | 'other', TranslationKey> = {
  fast: 'analytics.breakdown.fast',
  medium: 'analytics.breakdown.medium',
  other: 'analytics.breakdown.other',
};
