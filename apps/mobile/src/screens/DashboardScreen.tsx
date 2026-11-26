import React, { useCallback, useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedScrollHandler, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Bell, ChevronRight, Fan, Lock, LockOpen, ThermometerSun, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { GradientFade } from '../components/GradientFade';
import { SmoothChart } from '../components/SmoothChart';
import { TrendBadge } from '../components/TrendBadge';
import { AnimatedPercent } from '../components/charging/AnimatedPercent';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { vehicle } from '../data/mock';
import { getSeries } from '../data/analyticsData';
import { useSettingsStore } from '../store/settingsStore';
import { useChargingStore } from '../store/chargingStore';
import { rangeKm } from '../utils/charging';
import { TabScreenNavigation } from '../navigation/types';

const heroImage = require('../assets/car-hero.jpg');
const IMAGE_RATIO = 1024 / 768; // altura / largura da foto

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean; // definido = botão alternável (switch); indefinido = botão comum
}

function QuickAction({ icon, label, onPress, active }: QuickActionProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole={active === undefined ? 'button' : 'switch'} accessibilityState={active === undefined ? undefined : { checked: active }} accessibilityLabel={label}
      style={({ pressed }) => [styles.action, active && styles.actionActive, pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] }]}>
      {icon}
      <AppText variant="caption" color={active ? 'textPrimary' : 'textSecondary'}>{label}</AppText>
    </Pressable>
  );
}

export function DashboardScreen() {
  const navigation = useNavigation<TabScreenNavigation>();
  const insets = useSafeAreaInsets();
  const firstName = useSettingsStore((s) => s.user.name.split(' ')[0]);
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const heroH = Math.max(width * IMAGE_RATIO * 0.78, height * 0.52);

  // Bateria vem do estado compartilhado: se a recarga avança, a Home acompanha.
  const batteryPct = useChargingStore((s) => s.socPct);
  const [locked, setLocked] = useState(true);
  const [defrost, setDefrost] = useState(false);
  const [climateOn, setClimateOn] = useState(false);

  const toggleLock = useCallback(() => setLocked((v) => !v), []);
  const toggleDefrost = useCallback(() => setDefrost((v) => !v), []);
  const toggleClimate = useCallback(() => setClimateOn((v) => !v), []);
  const goCharging = useCallback(() => navigation.navigate('ChargingSession'), [navigation]);

  // --- Movimento ---
  // scrollY alimenta o parallax: a foto desloca 35% da velocidade do scroll (profundidade discreta)
  // e amplia no overscroll. Tudo roda na UI thread, sem re-render do React.
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => { scrollY.value = e.contentOffset.y; });
  const entry = useSharedValue(reduceMotion ? 1 : 0);
  const soc = useSharedValue(batteryPct);

  useEffect(() => {
    if (!reduceMotion) entry.value = withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) });
  }, [entry, reduceMotion]);
  useEffect(() => {
    soc.value = reduceMotion ? batteryPct : withTiming(batteryPct, { duration: 900, easing: Easing.out(Easing.cubic) });
  }, [batteryPct, soc, reduceMotion]);

  const imageStyle = useAnimatedStyle(() => ({
    opacity: entry.value,
    transform: [
      { translateY: scrollY.value * 0.35 - (scrollY.value < 0 ? scrollY.value * 0.5 : 0) },
      { scale: (1.12 - 0.12 * entry.value) + (scrollY.value < 0 ? -scrollY.value / 900 : 0) },
    ],
  }));
  const riseStyle = (delay: number) => useAnimatedStyle(() => ({ // eslint-disable-line react-hooks/rules-of-hooks
    opacity: withDelay(delay, withTiming(entry.value, { duration: 500 })),
    transform: [{ translateY: (1 - entry.value) * 24 }],
  }));
  const greetStyle = riseStyle(250);
  const batteryStyle = riseStyle(450);
  const barStyle = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, soc.value))}%` }));

  const trend = getSeries('efficiency', 'week');

  return (
    <View style={styles.root}>
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
        {/* HERO: foto real ocupa a largura toda e funde no fundo grafite */}
        <View style={{ height: heroH, overflow: 'hidden' }}>
          <Animated.View style={[StyleSheet.absoluteFill, imageStyle]}>
            <Image source={heroImage} style={{ width, height: heroH }} resizeMode="cover" accessibilityLabel="Electric sedan at dusk" />
          </Animated.View>
          <GradientFade color={colors.background} direction="up" style={{ height: insets.top + 110 }} />
          <GradientFade color={colors.background} direction="down" style={{ top: heroH * 0.45, height: heroH * 0.55 + 1 }} />

          <View style={[styles.header, { top: insets.top + spacing.sm }]}>
            <AppText variant="headline" style={{ letterSpacing: 2 }}>EV <AppText variant="headline" color="primary">COMMAND</AppText></AppText>
            <Pressable accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={12} style={styles.bell}>
              <Bell size={iconSize.md} color={colors.textPrimary} />
              <View style={styles.bellDot} />
            </Pressable>
          </View>

          <Animated.View style={[styles.greeting, greetStyle]}>
            <AppText variant="callout" color="textSecondary" style={{ letterSpacing: 1 }}>GOOD MORNING, {firstName.toUpperCase()}</AppText>
            <AppText variant="title1">{vehicle.name}</AppText>
            <View style={styles.status}><View style={styles.dot} /><AppText variant="caption" color="textSecondary">Connected · Parked</AppText></View>
          </Animated.View>
        </View>

        {/* Bateria: números grandes e barra animada */}
        <Animated.View style={[styles.section, batteryStyle]}>
          <View style={styles.batteryRow}>
            <View>
              <AnimatedPercent value={soc} initial={batteryPct} align="left" />
              <AppText variant="caption" color="textSecondary">Battery</AppText>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <AppText style={styles.range}>{rangeKm(batteryPct)} <AppText variant="headline" color="textSecondary">km</AppText></AppText>
              <AppText variant="caption" color="textSecondary">Estimated range</AppText>
            </View>
          </View>
          <View style={styles.track}><Animated.View style={[styles.fill, barStyle]} /></View>
        </Animated.View>

        <View style={[styles.section, styles.actions]}>
          <QuickAction onPress={toggleLock} active={locked} icon={locked ? <Lock size={iconSize.lg} color={colors.textPrimary} /> : <LockOpen size={iconSize.lg} color={colors.textPrimary} />} label={locked ? 'Locked' : 'Unlocked'} />
          <QuickAction onPress={toggleClimate} active={climateOn} icon={<Fan size={iconSize.lg} color={colors.textPrimary} />} label={climateOn ? 'Cooling 20°C' : 'Climate'} />
          <QuickAction onPress={goCharging} icon={<Zap size={iconSize.lg} color={colors.energy} />} label="Charge" />
          <QuickAction onPress={toggleDefrost} active={defrost} icon={<ThermometerSun size={iconSize.lg} color={colors.textPrimary} />} label="Defrost" />
        </View>

        <Pressable onPress={() => navigation.navigate('Analytics')} accessibilityRole="button" accessibilityLabel="Open analytics" style={[styles.section, styles.cons]}>
          <View style={styles.consHead}>
            <View>
              <AppText variant="headline">Energy Consumption</AppText>
              <AppText variant="caption" color="textSecondary">{vehicle.consumptionKwhPer100} kWh/100 km · last 7 days</AppText>
            </View>
            <View style={styles.consRight}>
              <TrendBadge pct={vehicle.consumptionChangePct} goodWhenDown />
              <ChevronRight size={iconSize.md} color={colors.textSecondary} />
            </View>
          </View>
          <SmoothChart values={trend.values} height={90} compact color={colors.primary} />
        </Pressable>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { position: 'absolute', left: sizes.screenPadding, right: sizes.screenPadding, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bell: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(16,17,20,0.55)', alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  greeting: { position: 'absolute', left: sizes.screenPadding, bottom: spacing.lg, gap: spacing.xs },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.energy },
  section: { marginHorizontal: sizes.screenPadding, marginTop: spacing.lg },
  batteryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  range: { fontSize: 28, lineHeight: 34, fontWeight: '700', color: colors.textPrimary },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.surface, marginTop: spacing.md, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3, backgroundColor: colors.energy },
  actions: { flexDirection: 'row', gap: spacing.sm },
  action: { flex: 1, height: 76, borderRadius: radius.lg, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  actionActive: { backgroundColor: colors.surfaceElevated },
  cons: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  consHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  consRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
