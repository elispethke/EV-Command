import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Battery, Gauge, Leaf } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { ScreenHeader } from '../components/ScreenHeader';
import { SegmentedControl } from '../components/SegmentedControl';
import { SmoothChart } from '../components/SmoothChart';
import { TrendBadge } from '../components/TrendBadge';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { Metric, PERIOD_STATS, Period, getSeries } from '../data/analyticsData';

const PERIODS = [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const METRICS: { value: Metric; label: string; color: string }[] = [
  { value: 'efficiency', label: 'Efficiency', color: colors.primary },
  { value: 'energy', label: 'Energy', color: colors.energy },
  { value: 'cost', label: 'Cost', color: colors.navigation },
];
const PERIOD_NAME: Record<Period, string> = { week: 'week', month: 'month', year: 'year' };
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });

function Indicator({ icon, value, unit, label }: { icon: React.ReactNode; value: string; unit: string; label: string }) {
  return (
    <View style={styles.indicator}>
      {icon}
      <AppText style={styles.indValue}>{value}<AppText variant="callout" color="textSecondary"> {unit}</AppText></AppText>
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </View>
  );
}

function CompareRow({ label, value, max, strong }: { label: string; value: number; max: number; strong?: boolean }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <View style={styles.between}>
        <AppText variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>{label}</AppText>
        <AppText variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>{value.toFixed(1)} kWh/100 km</AppText>
      </View>
      <View style={styles.thin}><View style={[styles.thinFill, { width: `${(value / max) * 100}%`, backgroundColor: strong ? colors.textPrimary : colors.textSecondary, opacity: strong ? 1 : 0.45 }]} /></View>
    </View>
  );
}

export function AnalyticsScreen() {
  const [period, setPeriod] = useState<Period>('month');
  const [metric, setMetric] = useState<Metric>('efficiency');
  const series = useMemo(() => getSeries(metric, period), [metric, period]);
  const stats = PERIOD_STATS[period];
  // Comparação derivada da mesma série do gráfico (consistente com o número grande).
  const eff = useMemo(() => getSeries('efficiency', period), [period]);
  const currentEff = eff.average;
  const previousEff = currentEff / (1 + eff.changePct / 100);
  const color = METRICS.find((m) => m.value === metric)?.color ?? colors.primary;
  const prefix = metric === 'cost' ? '€' : '';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Analytics" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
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
        <AppText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>Drag across the chart to inspect values</AppText>

        <Animated.View key={`${period}`} entering={FadeInDown.duration(450)} style={{ gap: spacing.lg }}>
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
            {stats.breakdown.map((b, i) => (
              <View key={b.label} style={{ gap: spacing.xs }}>
                <View style={styles.between}><AppText variant="callout" color="textSecondary">{b.label}</AppText><AppText variant="callout">{b.pct}%</AppText></View>
                <View style={styles.thin}><View style={[styles.thinFill, { width: `${b.pct}%`, backgroundColor: i === 0 ? colors.primary : colors.textSecondary, opacity: i === 0 ? 1 : 0.55 - i * 0.12 }]} /></View>
              </View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
  tabs: { flexDirection: 'row', gap: spacing.lg },
  tab: { paddingBottom: spacing.xs, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: colors.primary },
  hero: { gap: spacing.xs },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  big: { fontSize: 44, lineHeight: 48, fontWeight: '700', letterSpacing: -1, color: colors.textPrimary, fontVariant: ['tabular-nums'] },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  card: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
  thin: { height: 3, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' },
  thinFill: { height: '100%', borderRadius: 2 },
  indicators: { flexDirection: 'row', gap: spacing.sm },
  indicator: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs },
  indValue: { fontSize: 20, lineHeight: 26, fontWeight: '700', color: colors.textPrimary },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hair: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
});
