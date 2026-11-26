import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Route, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { AreaChart } from '../components/AreaChart';
import { Card } from '../components/Card';
import { DonutChart } from '../components/DonutChart';
import { ScreenHeader } from '../components/ScreenHeader';
import { SegmentedControl } from '../components/SegmentedControl';
import { TrendBadge } from '../components/TrendBadge';
import { colors, iconSize, sizes, spacing } from '../theme';
import { analytics } from '../data/mock';

type Period = 'week' | 'month' | 'year';
const PERIODS = [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const BREAKDOWN_COLORS = [colors.primary, colors.navigation, colors.textSecondary];

function StatCard({ icon, label, value, children }: { icon: React.ReactNode; label: string; value: string; children: React.ReactNode }) {
  return (
    <Card style={styles.stat}>
      <View style={styles.statIcon}>{icon}</View>
      <View style={styles.statText}>
        <AppText variant="caption" color="textSecondary">{label}</AppText>
        <AppText variant="title2">{value}</AppText>
        {children}
      </View>
    </Card>
  );
}

export function AnalyticsScreen() {
  const [period, setPeriod] = useState<Period>('month');
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Analytics" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SegmentedControl options={PERIODS} value={period} onChange={setPeriod} />
        <Card style={{ gap: spacing.sm }}>
          <View style={styles.between}>
            <AppText variant="headline">Energy Consumption</AppText>
            <AppText variant="caption" color="textSecondary">kWh/100 km</AppText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm }}>
            <AppText variant="title1">{analytics.consumption}</AppText>
            <TrendBadge pct={analytics.changePct} goodWhenDown suffix={` vs. last ${period}`} />
          </View>
          <AreaChart values={analytics.series} xLabels={analytics.xLabels} yMin={8} yMax={20} yStep={2} />
        </Card>
        <View style={styles.pair}>
          <StatCard label="Total Charged" value={`${analytics.totalChargedKwh} kWh`} icon={<Zap size={iconSize.lg} color={colors.primary} fill={colors.primary} />}>
            <TrendBadge pct={analytics.totalChargedChangePct} />
          </StatCard>
          <StatCard label="Total Cost" value={`€${analytics.totalCost.toFixed(2)}`} icon={<AppText variant="title2" color="primary">€</AppText>}>
            <TrendBadge pct={analytics.totalCostChangePct} goodWhenDown />
          </StatCard>
        </View>
        <View style={styles.pair}>
          <StatCard label="Total Distance" value={`${analytics.totalDistanceKm} km`} icon={<Route size={iconSize.lg} color={colors.primary} />}>
            <TrendBadge pct={analytics.totalDistanceChangePct} />
          </StatCard>
          <Card style={[styles.stat, styles.donutCard]}>
            <DonutChart size={72} segments={analytics.breakdown.map((b, i) => ({ value: b.pct, color: BREAKDOWN_COLORS[i % BREAKDOWN_COLORS.length] }))} />
            <View style={styles.legendBox}>
              <AppText variant="caption" color="textSecondary">Charging by Type</AppText>
              {analytics.breakdown.map((b, i) => (
                <View key={b.label} style={styles.between}>
                  <View style={styles.legend}><View style={[styles.legendDot, { backgroundColor: BREAKDOWN_COLORS[i % BREAKDOWN_COLORS.length] }]} /><AppText variant="caption">{b.label}</AppText></View>
                  <AppText variant="caption">{b.pct}%</AppText>
                </View>
              ))}
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.md, paddingBottom: spacing.xxxl },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pair: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  statText: { gap: 2 },
  statIcon: { width: 28, alignItems: 'center' },
  donutCard: { gap: spacing.sm },
  legendBox: { flex: 1, gap: 2 },
  legend: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  legendDot: { width: 6, height: 6, borderRadius: 3 },
});
