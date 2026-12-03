import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, ChevronRight, Timer, Zap } from 'lucide-react-native';
import { AppText, Button, Card, ScreenHeader } from '@/shared/components';
import { screenStyles } from '@/shared/styles';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { ChargingVisual } from '@/features/charging/components/ChargingVisual';
import { MetricTile } from '@/features/charging/components/MetricTile';
import { chargingHistory } from '@/features/charging/data/chargingSession';
import { useChargingSession } from '@/features/charging/hooks/useChargingSession';
import { styles } from './ChargingSessionScreen.styles';

export function ChargingSessionScreen() {
  const { t } = useTranslation();
  const { goBack, socPct, targetPct, status, toggle, powerKw, remaining, completed, rangeAddedKm } = useChargingSession();

  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title={t('charging.title')} align="center" onBack={goBack} />
      <ScrollView contentContainerStyle={screenStyles.content} showsVerticalScrollIndicator={false}>
        <ChargingVisual pct={socPct} status={status} />
        <View style={styles.metrics}>
          <MetricTile
            icon={<Zap size={iconSize.sm} color={colors.textPrimary} />}
            value={`${powerKw.toFixed(1)} kW`}
            label={t('charging.chargeRate')}
          />
          <MetricTile
            icon={<Timer size={iconSize.sm} color={colors.textPrimary} />}
            value={completed ? t('charging.done') : remaining}
            label={t('charging.timeTo', { pct: targetPct })}
          />
          <MetricTile value={`+${rangeAddedKm} km`} label={t('charging.rangeAdded')} />
        </View>
        <Button
          variant="secondary"
          label={completed ? t('charging.complete') : status === 'charging' ? t('charging.stop') : t('charging.resume')}
          onPress={toggle}
          disabled={completed}
          icon={status === 'charging' ? <View style={styles.stopIcon} /> : <Zap size={iconSize.md} color={colors.energy} />}
        />
        <View style={styles.sectionHeader}>
          <AppText variant="headline">{t('charging.history')}</AppText>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </View>
        {chargingHistory.map(h => (
          <Card key={h.id} style={styles.historyRow}>
            <Calendar size={iconSize.lg} color={colors.textPrimary} />
            <View style={styles.historyText}>
              <AppText variant="body">{h.date}</AppText>
              <AppText variant="caption" color="textSecondary">
                {h.energyKwh} kWh · €{h.cost.toFixed(2)}
              </AppText>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
