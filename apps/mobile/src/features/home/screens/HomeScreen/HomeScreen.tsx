import React from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, ChevronRight, Fan, Lock, LockOpen, ThermometerSun, Zap } from 'lucide-react-native';
import { AnimatedPercent, AppText, GradientFade, SmoothChart, TrendBadge } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize, spacing } from '@/shared/theme';
import { useIdentityStore } from '@/features/authentication';
import { rangeKm, useChargingStore } from '@/features/charging';
import { getSeries } from '@/features/analytics';
import { QuickAction } from '@/features/home/components/QuickAction';
import { HERO_IMAGE, IMAGE_RATIO } from '@/features/home/constants/hero';
import { vehicle } from '@/features/home/data/vehicle';
import { useHomeMotion } from '@/features/home/hooks/useHomeMotion';
import { useVehicleControls } from '@/features/home/hooks/useVehicleControls';
import { styles } from './HomeScreen.styles';

export function HomeScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const firstName = useIdentityStore(s => s.identity.name.split(' ')[0]);
  const { width, height } = useWindowDimensions();
  const heroH = Math.max(width * IMAGE_RATIO * 0.78, height * 0.52);

  // Bateria vem do estado compartilhado: se a recarga avança, a Home acompanha.
  const batteryPct = useChargingStore(s => s.socPct);
  const { locked, defrost, climateOn, toggleLock, toggleDefrost, toggleClimate, goCharging, goAnalytics } = useVehicleControls();
  const { soc, onScroll, imageStyle, greetStyle, batteryStyle, barStyle } = useHomeMotion(batteryPct);

  const trend = getSeries('efficiency', 'week');

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HERO: foto real ocupa a largura toda e funde no fundo grafite */}
        <View style={[styles.hero, { height: heroH }]}>
          <Animated.View style={[StyleSheet.absoluteFill, imageStyle]}>
            <Image source={HERO_IMAGE} style={{ width, height: heroH }} resizeMode="cover" accessibilityLabel={t('home.heroImage')} />
          </Animated.View>
          <GradientFade color={colors.background} direction="up" style={{ height: insets.top + 110 }} />
          <GradientFade color={colors.background} direction="down" style={{ top: heroH * 0.45, height: heroH * 0.55 + 1 }} />

          <View style={[styles.header, { top: insets.top + spacing.sm }]}>
            <AppText variant="headline" style={styles.brand}>
              EV{' '}
              <AppText variant="headline" color="primary">
                COMMAND
              </AppText>
            </AppText>
            <Pressable accessibilityRole="button" accessibilityLabel={t('home.notifications')} hitSlop={12} style={styles.bell}>
              <Bell size={iconSize.md} color={colors.textPrimary} />
              <View style={styles.bellDot} />
            </Pressable>
          </View>

          <Animated.View style={[styles.greeting, greetStyle]}>
            <AppText variant="callout" color="textSecondary" style={styles.greetingLabel}>
              {t('home.greeting', { name: firstName.toUpperCase() })}
            </AppText>
            <AppText variant="title1">{vehicle.name}</AppText>
            <View style={styles.status}>
              <View style={styles.dot} />
              <AppText variant="caption" color="textSecondary">
                {t('home.status')}
              </AppText>
            </View>
          </Animated.View>
        </View>

        {/* Bateria: números grandes e barra animada */}
        <Animated.View style={[styles.section, batteryStyle]}>
          <View style={styles.batteryRow}>
            <View>
              <AnimatedPercent value={soc} initial={batteryPct} align="left" />
              <AppText variant="caption" color="textSecondary">
                {t('home.battery')}
              </AppText>
            </View>
            <View style={styles.rangeBox}>
              <AppText style={styles.range}>
                {rangeKm(batteryPct)}{' '}
                <AppText variant="headline" color="textSecondary">
                  km
                </AppText>
              </AppText>
              <AppText variant="caption" color="textSecondary">
                {t('home.estimatedRange')}
              </AppText>
            </View>
          </View>
          <View style={styles.track}>
            <Animated.View style={[styles.fill, barStyle]} />
          </View>
        </Animated.View>

        <View style={[styles.section, styles.actions]}>
          <QuickAction
            onPress={toggleLock}
            active={locked}
            icon={
              locked ? <Lock size={iconSize.lg} color={colors.textPrimary} /> : <LockOpen size={iconSize.lg} color={colors.textPrimary} />
            }
            label={locked ? t('home.locked') : t('home.unlocked')}
          />
          <QuickAction
            onPress={toggleClimate}
            active={climateOn}
            icon={<Fan size={iconSize.lg} color={colors.textPrimary} />}
            label={climateOn ? t('home.cooling') : t('home.climate')}
          />
          <QuickAction onPress={goCharging} icon={<Zap size={iconSize.lg} color={colors.energy} />} label={t('home.charge')} />
          <QuickAction
            onPress={toggleDefrost}
            active={defrost}
            icon={<ThermometerSun size={iconSize.lg} color={colors.textPrimary} />}
            label={t('home.defrost')}
          />
        </View>

        <Pressable
          onPress={goAnalytics}
          accessibilityRole="button"
          accessibilityLabel={t('home.openAnalytics')}
          style={[styles.section, styles.cons]}
        >
          <View style={styles.consHead}>
            <View>
              <AppText variant="headline">{t('home.consumption')}</AppText>
              <AppText variant="caption" color="textSecondary">
                {t('home.consumptionSubtitle', { value: vehicle.consumptionKwhPer100 })}
              </AppText>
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
