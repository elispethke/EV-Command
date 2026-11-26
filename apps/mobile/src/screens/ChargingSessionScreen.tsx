import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, ChevronRight, Timer, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { CarHero } from '../components/CarHero';
import { MetricTile } from '../components/MetricTile';
import { ProgressRing } from '../components/ProgressRing';
import { ScreenHeader } from '../components/ScreenHeader';
import { colors, iconSize, sizes, spacing } from '../theme';
import { chargingSession as session } from '../data/mock';
import { useGoBack } from '../navigation/useGoBack';

export function ChargingSessionScreen() {
  const goBack = useGoBack();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Charging Session" align="center" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <ProgressRing value={session.socPct} />
          <View style={styles.car}><CarHero width={190} glow="energy" /></View>
        </View>
        <View style={styles.metrics}>
          <MetricTile icon={<Zap size={iconSize.sm} color={colors.textPrimary} />} value={`${session.powerKw} kW`} label="Charge rate" />
          <MetricTile icon={<Timer size={iconSize.sm} color={colors.textPrimary} />} value={session.timeTo100} label="Time to 100%" />
          <MetricTile value={`+${session.rangeAddedKm} km`} label="Range added" />
        </View>
        <Button variant="secondary" label="Stop Charging" onPress={goBack} icon={<View style={styles.stopIcon} />} />
        <View style={styles.sectionHeader}>
          <AppText variant="headline">Charging History</AppText>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </View>
        {session.history.map((h) => (
          <Card key={h.id} style={styles.historyRow}>
            <Calendar size={iconSize.lg} color={colors.textPrimary} />
            <View style={{ flex: 1 }}>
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
  hero: { flexDirection: 'row', alignItems: 'center', minHeight: 190 },
  car: { position: 'absolute', right: -70, top: 40, opacity: 0.55 },
  metrics: { flexDirection: 'row', gap: spacing.sm },
  stopIcon: { width: 16, height: 16, borderRadius: 3, backgroundColor: colors.primary },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
