import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Battery, Gauge, Leaf } from 'lucide-react-native';
import { Texto, GraficoSuave, IndicadorTendencia } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { LinhaComparacao } from '@/features/analytics/components/CompareRow';
import { Indicador } from '@/features/analytics/components/Indicator';
import { BREAKDOWN_KEYS, PERIOD_NAME_KEYS } from '@/features/analytics/constants/analises';
import { formatarInteiro as fmt } from '@/features/analytics/utils/formatacao';
import { ConteudoAnalisesProps } from './ConteudoAnalises.tipos';
import { styles } from './ConteudoAnalises.estilos';

export function ConteudoAnalises({ data }: ConteudoAnalisesProps) {
  const { t } = useTranslation();
  const { period, series, stats, currentEff, previousEff, color, prefix } = data;
  const periodName = t(PERIOD_NAME_KEYS[period]);

  return (
    <>
      <View style={styles.hero}>
        <Texto variant="caption" color="textSecondary">
          {t(period === 'year' ? 'analytics.averagePerMonth' : 'analytics.averagePerDay', { unit: series.unit })}
        </Texto>
        <View style={styles.heroRow}>
          <Texto style={styles.big}>
            {prefix}
            {series.average.toFixed(series.decimals)}
          </Texto>
          <IndicadorTendencia
            pct={series.changePct}
            goodWhenDown={series.goodWhenDown}
            suffix={t('analytics.vsLast', { period: periodName })}
          />
        </View>
      </View>

      <GraficoSuave
        values={series.values}
        labels={series.labels}
        height={210}
        color={color}
        unit={series.unit}
        decimals={series.decimals}
      />
      <Texto variant="caption" color="textSecondary" style={styles.hint}>
        {t('analytics.dragHint')}
      </Texto>

      <Animated.View key={period} entering={FadeInDown.duration(450)} style={styles.details}>
        <View style={styles.card}>
          <Texto variant="headline">{t('analytics.comparison')}</Texto>
          <LinhaComparacao
            label={t('analytics.thisPeriod', { period: periodName })}
            value={currentEff}
            max={Math.max(currentEff, previousEff)}
            strong
          />
          <LinhaComparacao
            label={t('analytics.lastPeriod', { period: periodName })}
            value={previousEff}
            max={Math.max(currentEff, previousEff)}
          />
        </View>

        <View style={styles.indicators}>
          <Indicador
            icon={<Battery size={iconSize.md} color={colors.energy} />}
            value={fmt(stats.avgRangeKm)}
            unit="km"
            label={t('analytics.avgRange')}
          />
          <Indicador
            icon={<Gauge size={iconSize.md} color={colors.textPrimary} />}
            value={`${stats.whPerKm}`}
            unit="Wh/km"
            label={t('analytics.efficiency')}
          />
          <Indicador
            icon={<Leaf size={iconSize.md} color={colors.energy} />}
            value={stats.regenKwh.toFixed(1)}
            unit="kWh"
            label={t('analytics.regenerated')}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.statRow}>
            <View>
              <Texto variant="caption" color="textSecondary">
                {t('analytics.energyCharged')}
              </Texto>
              <Texto variant="title2">{fmt(stats.chargedKwh)} kWh</Texto>
            </View>
            <IndicadorTendencia pct={stats.chargedChange} />
          </View>
          <View style={styles.hair} />
          <View style={styles.statRow}>
            <View>
              <Texto variant="caption" color="textSecondary">
                {t('analytics.chargingCost')}
              </Texto>
              <Texto variant="title2">€{fmt(stats.cost)}</Texto>
            </View>
            <IndicadorTendencia pct={stats.costChange} goodWhenDown />
          </View>
          <View style={styles.hair} />
          <View style={styles.statRow}>
            <View>
              <Texto variant="caption" color="textSecondary">
                {t('analytics.distanceDriven')}
              </Texto>
              <Texto variant="title2">{fmt(stats.distanceKm)} km</Texto>
            </View>
            <IndicadorTendencia pct={stats.distanceChange} />
          </View>
        </View>

        <View style={styles.card}>
          <Texto variant="headline">{t('analytics.byType')}</Texto>
          {stats.breakdown.map((b, i) => {
            const barOpacity = i === 0 ? 1 : 0.55 - i * 0.12;
            return (
              <View key={b.kind} style={styles.breakdownRow}>
                <View style={styles.between}>
                  <Texto variant="callout" color="textSecondary">
                    {t(BREAKDOWN_KEYS[b.kind])}
                  </Texto>
                  <Texto variant="callout">{b.pct}%</Texto>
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
