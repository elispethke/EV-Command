import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Texto, EstadoErro, EstadoCarregando, CabecalhoTela, ControleSegmentado } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { estilosTela } from '@/shared/styles';
import { ConteudoAnalises } from '@/features/analytics/components/AnalyticsContent';
import { METRICS, PERIODS } from '@/features/analytics/constants/analises';
import { useAnalises } from '@/features/analytics/hooks/useAnalises';
import { styles } from './TelaAnalises.estilos';

export function TelaAnalises() {
  const { t } = useTranslation();
  const { period, setPeriod, metric, setMetric, view, isLoading, isError, refetch } = useAnalises();
  const periodOptions = PERIODS.map(p => ({ value: p.value, label: t(p.labelKey) }));

  return (
    <SafeAreaView style={estilosTela.safe} edges={['top']}>
      <CabecalhoTela title={t('analytics.title')} />
      <ScrollView contentContainerStyle={estilosTela.content} showsVerticalScrollIndicator={false}>
        <ControleSegmentado options={periodOptions} value={period} onChange={setPeriod} />

        <View style={styles.tabs}>
          {METRICS.map(m => (
            <Pressable
              key={m.value}
              onPress={() => setMetric(m.value)}
              accessibilityRole="tab"
              accessibilityState={{ selected: metric === m.value }}
              style={[styles.tab, metric === m.value && styles.tabActive]}
            >
              <Texto variant="callout" color={metric === m.value ? 'textPrimary' : 'textSecondary'}>
                {t(m.labelKey)}
              </Texto>
            </Pressable>
          ))}
        </View>

        {view ? <ConteudoAnalises data={view} /> : isLoading ? <EstadoCarregando /> : isError ? <EstadoErro onRetry={refetch} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
