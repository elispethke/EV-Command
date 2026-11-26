import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, ChevronRight, Timer, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ChargingVisual } from '../components/charging/ChargingVisual';
import { MetricTile } from '../components/MetricTile';
import { ScreenHeader } from '../components/ScreenHeader';
import { colors, iconSize, sizes, spacing } from '../theme';
import { chargingSession as session } from '../data/mock';
import { useChargingSimulation } from '../hooks/useChargingSimulation';
import { useGoBack } from '../navigation/useGoBack';
import { useChargingStore } from '../store/chargingStore';
import { chargePowerKw, estimateRemainingMinutes, formatDuration, rangeKm } from '../utils/charging';

export function ChargingSessionScreen() {
  const goBack = useGoBack();
  const { socPct, startSocPct, targetPct, status, toggle } = useChargingStore();
  useChargingSimulation();

  // Valores derivados do estado (função pura), não guardados em estado: não há como ficarem fora de sincronia.
  const powerKw = chargePowerKw(socPct);
  const remaining = formatDuration(estimateRemainingMinutes(socPct, targetPct, powerKw));
  const completed = status === 'completed';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Charging Session" align="center" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ChargingVisual pct={socPct} status={status} />
        <View style={styles.metrics}>
          <MetricTile icon={<Zap size={iconSize.sm} color={colors.textPrimary} />} value={`${powerKw.toFixed(1)} kW`} label="Charge rate" />
          <MetricTile icon={<Timer size={iconSize.sm} color={colors.textPrimary} />} value={completed ? 'Done' : remaining} label={`Time to ${targetPct}%`} />
          <MetricTile value={`+${rangeKm(socPct - startSocPct)} km`} label="Range added" />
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
        {session.history.map((h) => (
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

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
  metrics: { flexDirection: 'row', gap: spacing.sm },
  stopIcon: { width: 16, height: 16, borderRadius: 3, backgroundColor: colors.primary },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  historyText: { flex: 1 },
});
