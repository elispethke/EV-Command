import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Battery, Gauge, Leaf } from 'lucide-react-native';
import { AppText, SmoothChart, TrendBadge } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { CompareRow } from '@/features/analytics/components/CompareRow';
import { Indicator } from '@/features/analytics/components/Indicator';
import { BREAKDOWN_KEYS, PERIOD_NAME_KEYS } from '@/features/analytics/constants/analytics';
import { formatInteger as fmt } from '@/features/analytics/utils/format';
import { AnalyticsContentProps } from './AnalyticsContent.types';
import { styles } from './AnalyticsContent.styles';

export function AnalyticsContent({ data }: AnalyticsContentProps) {
  const { t } = useTranslation();
  const { period, series, stats, currentEff, previousEff, color, prefix } = data;
  const periodName = t(PERIOD_NAME_KEYS[period]);

  return (
    <>
      <View style={styles.hero}>
        <AppText variant="caption" color="textSecondary">
          {t(period === 'year' ? 'analytics.averagePerMonth' : 'analytics.averagePerDay', { unit: series.unit })}
        </AppText>
        <View style={styles.heroRow}>
          <AppText style={styles.big}>
            {prefix}
            {series.average.toFixed(series.decimals)}
          </AppText>
          <TrendBadge pct={series.changePct} goodWhenDown={series.goodWhenDown} suffix={t('analytics.vsLast', { period: periodName })} />
        </View>
      </View>

      <SmoothChart values={series.values} labels={series.labels} height={210} color={color} unit={series.unit} decimals={series.decimals} />
      <AppText variant="caption" color="textSecondary" style={styles.hint}>
        {t('analytics.dragHint')}
      </AppText>

      <Animated.View key={period} entering={FadeInDown.duration(450)} style={styles.details}>
        <View style={styles.card}>
          <AppText variant="headline">{t('analytics.comparison')}</AppText>
          <CompareRow
            label={t('analytics.thisPeriod', { period: periodName })}
            value={currentEff}
            max={Math.max(currentEff, previousEff)}
            strong
          />
          <CompareRow
            label={t('analytics.lastPeriod', { period: periodName })}
            value={previousEff}
            max={Math.max(currentEff, previousEff)}
          />
        </View>

        <View style={styles.indicators}>
          <Indicator
            icon={<Battery size={iconSize.md} color={colors.energy} />}
            value={fmt(stats.avgRangeKm)}
            unit="km"
            label={t('analytics.avgRange')}
          />
          <Indicator
            icon={<Gauge size={iconSize.md} color={colors.textPrimary} />}
            value={`${stats.whPerKm}`}
            unit="Wh/km"
            label={t('analytics.efficiency')}
          />
          <Indicator
            icon={<Leaf size={iconSize.md} color={colors.energy} />}
            value={stats.regenKwh.toFixed(1)}
            unit="kWh"
            label={t('analytics.regenerated')}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.statRow}>
            <View>
              <AppText variant="caption" color="textSecondary">
                {t('analytics.energyCharged')}
              </AppText>
              <AppText variant="title2">{fmt(stats.chargedKwh)} kWh</AppText>
            </View>
            <TrendBadge pct={stats.chargedChange} />
          </View>
          <View style={styles.hair} />
          <View style={styles.statRow}>
            <View>
              <AppText variant="caption" color="textSecondary">
                {t('analytics.chargingCost')}
              </AppText>
              <AppText variant="title2">€{fmt(stats.cost)}</AppText>
            </View>
            <TrendBadge pct={stats.costChange} goodWhenDown />
          </View>
          <View style={styles.hair} />
          <View style={styles.statRow}>
            <View>
              <AppText variant="caption" color="textSecondary">
                {t('analytics.distanceDriven')}
              </AppText>
              <AppText variant="title2">{fmt(stats.distanceKm)} km</AppText>
            </View>
            <TrendBadge pct={stats.distanceChange} />
          </View>
        </View>

        <View style={styles.card}>
          <AppText variant="headline">{t('analytics.byType')}</AppText>
          {stats.breakdown.map((b, i) => {
            const barOpacity = i === 0 ? 1 : 0.55 - i * 0.12;
            return (
              <View key={b.kind} style={styles.breakdownRow}>
                <View style={styles.between}>
                  <AppText variant="callout" color="textSecondary">
                    {t(BREAKDOWN_KEYS[b.kind])}
                  </AppText>
                  <AppText variant="callout">{b.pct}%</AppText>
                </View>
                <View style={styles.thin}>
                  <View
                    style={[
                      styles.thinFill,
                      { width: `${b.pct}%`, backgroundColor: i === 0 ? colors.primary : colors.textSecondary, opacity: barOpacity },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </Animated.View>
    </>
  );
}
