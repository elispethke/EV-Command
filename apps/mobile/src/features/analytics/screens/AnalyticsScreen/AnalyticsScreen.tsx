import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, ErrorState, LoadingState, ScreenHeader, SegmentedControl } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { screenStyles } from '@/shared/styles';
import { AnalyticsContent } from '@/features/analytics/components/AnalyticsContent';
import { METRICS, PERIODS } from '@/features/analytics/constants/analytics';
import { useAnalytics } from '@/features/analytics/hooks/useAnalytics';
import { styles } from './AnalyticsScreen.styles';

export function AnalyticsScreen() {
  const { t } = useTranslation();
  const { period, setPeriod, metric, setMetric, view, isLoading, isError, refetch } = useAnalytics();
  const periodOptions = PERIODS.map(p => ({ value: p.value, label: t(p.labelKey) }));

  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title={t('analytics.title')} />
      <ScrollView contentContainerStyle={screenStyles.content} showsVerticalScrollIndicator={false}>
        <SegmentedControl options={periodOptions} value={period} onChange={setPeriod} />

        <View style={styles.tabs}>
          {METRICS.map(m => (
            <Pressable
              key={m.value}
              onPress={() => setMetric(m.value)}
              accessibilityRole="tab"
              accessibilityState={{ selected: metric === m.value }}
              style={[styles.tab, metric === m.value && styles.tabActive]}
            >
              <AppText variant="callout" color={metric === m.value ? 'textPrimary' : 'textSecondary'}>
                {t(m.labelKey)}
              </AppText>
            </Pressable>
          ))}
        </View>

        {view ? <AnalyticsContent data={view} /> : isLoading ? <LoadingState /> : isError ? <ErrorState onRetry={refetch} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
