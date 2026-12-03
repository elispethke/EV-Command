import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, ChevronRight, Timer, Zap } from 'lucide-react-native';
import { AppText, Button, Card, ScreenHeader } from '@/shared/components';
import { screenStyles } from '@/shared/styles';
import { colors, iconSize } from '@/shared/theme';
import { ChargingVisual } from '@/features/charging/components/ChargingVisual';
import { MetricTile } from '@/features/charging/components/MetricTile';
import { chargingHistory } from '@/features/charging/data/chargingSession';
import { useChargingSession } from '@/features/charging/hooks/useChargingSession';
import { styles } from './ChargingSessionScreen.styles';

export function ChargingSessionScreen() {
  const { goBack, socPct, targetPct, status, toggle, powerKw, remaining, completed, rangeAddedKm } = useChargingSession();

  return (
    <SafeAreaView style={screenStyles.safe} edges={['top']}>
      <ScreenHeader title="Charging Session" align="center" onBack={goBack} />
      <ScrollView contentContainerStyle={screenStyles.content} showsVerticalScrollIndicator={false}>
        <ChargingVisual pct={socPct} status={status} />
        <View style={styles.metrics}>
          <MetricTile icon={<Zap size={iconSize.sm} color={colors.textPrimary} />} value={`${powerKw.toFixed(1)} kW`} label="Charge rate" />
          <MetricTile icon={<Timer size={iconSize.sm} color={colors.textPrimary} />} value={completed ? 'Done' : remaining} label={`Time to ${targetPct}%`} />
          <MetricTile value={`+${rangeAddedKm} km`} label="Range added" />
        </View>
        <Button
          variant="secondary"
          label={completed ? 'Charging complete' : status === 'charging' ? 'Stop Charging' : 'Resume Charging'}
          onPress={toggle}
          disabled={completed}
          icon={status === 'charging' ? <View style={styles.stopIcon} /> : <Zap size={iconSize.md} color={colors.energy} />}
        />
        <View style={styles.sectionHeader}>
          <AppText variant="headline">Charging History</AppText>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </View>
        {chargingHistory.map((h) => (
          <Card key={h.id} style={styles.historyRow}>
            <Calendar size={iconSize.lg} color={colors.textPrimary} />
            <View style={styles.historyText}>
              <AppText variant="body">{h.date}</AppText>
              <AppText variant="caption" color="textSecondary">{h.energyKwh} kWh · €{h.cost.toFixed(2)}</AppText>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
