import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Bell, ChevronRight, Fan, Lock, LockOpen, ThermometerSun, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { CarHero } from '../components/CarHero';
import { MiniBarChart } from '../components/MiniBarChart';
import { ProgressBar } from '../components/ProgressBar';
import { TrendBadge } from '../components/TrendBadge';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { vehicle } from '../data/mock';
import { useChargingStore } from '../store/chargingStore';
import { rangeKm } from '../utils/charging';
import { TabScreenNavigation } from '../navigation/types';

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean; // definido = botão alternável (switch); indefinido = botão comum
}

function QuickAction({ icon, label, onPress, active }: QuickActionProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole={active === undefined ? 'button' : 'switch'} accessibilityState={active === undefined ? undefined : { checked: active }} accessibilityLabel={label} style={({ pressed }) => [styles.action, active && styles.actionActive, pressed && { opacity: 0.8 }]}>
      {icon}
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </Pressable>
  );
}

export function DashboardScreen() {
  const navigation = useNavigation<TabScreenNavigation>();
  // Bateria vem do estado compartilhado: se a recarga avança, a Home acompanha.
  const batteryPct = useChargingStore((s) => s.socPct);
  const [locked, setLocked] = useState(true);
  const [defrost, setDefrost] = useState(false);

  // useCallback mantém a referência de onPress estável entre renderizações. O ganho só existe se o
  // tile for React.memo E os outros props (ex.: icon) também forem estáveis; aqui é didático, o custo é baixo.
  const toggleLock = useCallback(() => setLocked((v) => !v), []);
  const toggleDefrost = useCallback(() => setDefrost((v) => !v), []);
  const goCharging = useCallback(() => navigation.navigate('ChargingSession'), [navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <AppText variant="headline" style={{ letterSpacing: 1.5 }}>
            <AppText variant="headline" color="primary">{'// '}</AppText>EV <AppText variant="headline">COMMAND</AppText>
          </AppText>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={12}>
            <Bell size={iconSize.lg} color={colors.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.hero}>
          <View style={styles.greeting}>
            <AppText variant="title1">Good Morning,{'\n'}Elis</AppText>
            <AppText variant="callout" color="textSecondary">Your vehicle is connected</AppText>
          </View>
          <View style={styles.car}><CarHero width={230} /></View>
        </View>

        <View style={styles.vehicleRow}>
          <View>
            <AppText variant="headline">{vehicle.name}</AppText>
            <View style={styles.status}>
              <View style={styles.dot} />
              <AppText variant="caption" color="textSecondary">Connected</AppText>
            </View>
          </View>
          <ChevronRight size={iconSize.md} color={colors.textSecondary} />
        </View>

        <Card style={{ gap: spacing.md }}>
          <View style={styles.batteryRow}>
            <View style={styles.batteryLeft}>
              <View style={styles.batteryIcon}><View style={[styles.batteryFill, { height: `${batteryPct}%` }]} /></View>
              <AppText variant="title1">{batteryPct}%</AppText>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <AppText variant="title2">{rangeKm(batteryPct)} km</AppText>
              <AppText variant="caption" color="textSecondary">Estimated range</AppText>
            </View>
          </View>
          <ProgressBar value={batteryPct} />
        </Card>

        <View style={styles.actions}>
          <QuickAction onPress={toggleLock} active={locked}
            icon={locked ? <Lock size={iconSize.lg} color={colors.textPrimary} /> : <LockOpen size={iconSize.lg} color={colors.textPrimary} />}
            label={locked ? 'Locked' : 'Unlocked'} />
          <QuickAction onPress={() => {}} icon={<Fan size={iconSize.lg} color={colors.textPrimary} />} label="22°C" />
          <QuickAction onPress={goCharging} icon={<Zap size={iconSize.lg} color={colors.textPrimary} />} label="Charge" />
          <QuickAction onPress={toggleDefrost} active={defrost} icon={<ThermometerSun size={iconSize.lg} color={colors.textPrimary} />} label="Defrost" />
        </View>

        <Pressable onPress={() => navigation.navigate('Analytics')} accessibilityRole="button">
          <Card style={{ gap: spacing.md }}>
            <View style={styles.consRow}>
              <AppText variant="headline">Energy Consumption</AppText>
              <View style={styles.consRight}>
                <AppText variant="callout" color="textSecondary">{vehicle.consumptionKwhPer100} kWh/100 km</AppText>
                <ChevronRight size={iconSize.md} color={colors.textSecondary} />
              </View>
            </View>
            <View style={styles.consRow}>
              <MiniBarChart values={vehicle.weeklyBars} />
              <TrendBadge pct={vehicle.consumptionChangePct} goodWhenDown suffix=" vs. last week" />
            </View>
          </Card>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hero: { flexDirection: 'row', alignItems: 'center', minHeight: 130 },
  greeting: { gap: spacing.xs, zIndex: 2 },
  car: { position: 'absolute', right: -40, top: 4 },
  vehicleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.energy },
  batteryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  batteryLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  batteryIcon: { width: 22, height: 30, borderRadius: 5, borderWidth: 2, borderColor: colors.energy, justifyContent: 'flex-end', padding: 2 },
  batteryFill: { width: '100%', backgroundColor: colors.energy, borderRadius: 2 },
  actions: { flexDirection: 'row', gap: spacing.sm },
  action: { flex: 1, height: 72, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  actionActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  consRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  consRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
