import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Battery, Gauge, Leaf } from 'lucide-react-native';
import { AppText, ScreenHeader, SegmentedControl, SmoothChart, TrendBadge } from '@/shared/components';
import { screenStyles } from '@/shared/styles';
import { colors, iconSize } from '@/shared/theme';
import { CompareRow } from '@/features/analytics/components/CompareRow';
import { Indicator } from '@/features/analytics/components/Indicator';
import { METRICS, PERIODS, PERIOD_NAME } from '@/features/analytics/constants/analytics';
import { useAnalytics } from '@/features/analytics/hooks/useAnalytics';
import { formatInteger as fmt } from '@/features/analytics/utils/format';
import { styles } from './AnalyticsScreen.styles';

export function AnalyticsScreen() {
  const { period, setPeriod, metric, setMetric, series, stats, currentEff, previousEff, color, prefix } = useAnalytics();

  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title="Analytics" />
      <ScrollView contentContainerStyle={screenStyles.content} showsVerticalScrollIndicator={false}>
        <SegmentedControl options={PERIODS} value={period} onChange={setPeriod} />

        <View style={styles.tabs}>
          {METRICS.map((m) => (
            <Pressable key={m.value} onPress={() => setMetric(m.value)} accessibilityRole="tab" accessibilityState={{ selected: metric === m.value }} style={[styles.tab, metric === m.value && styles.tabActive]}>
              <AppText variant="callout" color={metric === m.value ? 'textPrimary' : 'textSecondary'}>{m.label}</AppText>
            </Pressable>
          ))}
        </View>

        <View style={styles.hero}>
          <AppText variant="caption" color="textSecondary">{`Average per ${period === 'year' ? 'month' : 'day'} · ${series.unit}`}</AppText>
          <View style={styles.heroRow}>
            <AppText style={styles.big}>{prefix}{series.average.toFixed(series.decimals)}</AppText>
            <TrendBadge pct={series.changePct} goodWhenDown={series.goodWhenDown} suffix={` vs. last ${PERIOD_NAME[period]}`} />
          </View>
        </View>

        <SmoothChart values={series.values} labels={series.labels} height={210} color={color} unit={series.unit} decimals={series.decimals} />
        <AppText variant="caption" color="textSecondary" style={styles.hint}>Drag across the chart to inspect values</AppText>

        <Animated.View key={`${period}`} entering={FadeInDown.duration(450)} style={styles.details}>
          <View style={styles.card}>
            <AppText variant="headline">Efficiency comparison</AppText>
            <CompareRow label={`This ${PERIOD_NAME[period]}`} value={currentEff} max={Math.max(currentEff, previousEff)} strong />
            <CompareRow label={`Last ${PERIOD_NAME[period]}`} value={previousEff} max={Math.max(currentEff, previousEff)} />
          </View>

          <View style={styles.indicators}>
            <Indicator icon={<Battery size={iconSize.md} color={colors.energy} />} value={fmt(stats.avgRangeKm)} unit="km" label="Avg. real range" />
            <Indicator icon={<Gauge size={iconSize.md} color={colors.textPrimary} />} value={`${stats.whPerKm}`} unit="Wh/km" label="Efficiency" />
            <Indicator icon={<Leaf size={iconSize.md} color={colors.energy} />} value={stats.regenKwh.toFixed(1)} unit="kWh" label="Regenerated" />
          </View>

          <View style={styles.card}>
            <View style={styles.statRow}><View><AppText variant="caption" color="textSecondary">Energy charged</AppText><AppText variant="title2">{fmt(stats.chargedKwh)} kWh</AppText></View><TrendBadge pct={stats.chargedChange} /></View>
            <View style={styles.hair} />
            <View style={styles.statRow}><View><AppText variant="caption" color="textSecondary">Charging cost</AppText><AppText variant="title2">€{fmt(stats.cost)}</AppText></View><TrendBadge pct={stats.costChange} goodWhenDown /></View>
            <View style={styles.hair} />
            <View style={styles.statRow}><View><AppText variant="caption" color="textSecondary">Distance driven</AppText><AppText variant="title2">{fmt(stats.distanceKm)} km</AppText></View><TrendBadge pct={stats.distanceChange} /></View>
          </View>

          <View style={styles.card}>
            <AppText variant="headline">Charging by type</AppText>
            {stats.breakdown.map((b, i) => {
              const barOpacity = i === 0 ? 1 : 0.55 - i * 0.12;
              return (
                <View key={b.label} style={styles.breakdownRow}>
                  <View style={styles.between}><AppText variant="callout" color="textSecondary">{b.label}</AppText><AppText variant="callout">{b.pct}%</AppText></View>
                  <View style={styles.thin}><View style={[styles.thinFill, { width: `${b.pct}%`, backgroundColor: i === 0 ? colors.primary : colors.textSecondary, opacity: barOpacity }]} /></View>
                </View>
              );
            })}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
