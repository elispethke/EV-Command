import React from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, ChevronRight, Fan, Lock, LockOpen, ThermometerSun, Zap } from 'lucide-react-native';
import { PercentualAnimado, Texto, DegradeSuave, GraficoSuave, IndicadorTendencia } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize, spacing } from '@/shared/theme';
import { useArmazenamentoIdentidade } from '@/features/authentication';
import { autonomiaKm, useArmazenamentoRecarga } from '@/features/charging';
import { obterSerie } from '@/features/analytics';
import { AcaoRapida } from '@/features/home/components/QuickAction';
import { HERO_IMAGE, IMAGE_RATIO } from '@/features/home/constants/heroi';
import { vehicle } from '@/features/home/data/veiculo';
import { useMovimentoInicio } from '@/features/home/hooks/useMovimentoInicio';
import { useControlesVeiculo } from '@/features/home/hooks/useControlesVeiculo';
import { styles } from './TelaInicio.estilos';

export function TelaInicio() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const firstName = useArmazenamentoIdentidade(s => s.identity.name.split(' ')[0]);
  const { width, height } = useWindowDimensions();
  const heroH = Math.max(width * IMAGE_RATIO * 0.78, height * 0.52);

  // Bateria vem do estado compartilhado: se a recarga avança, a Home acompanha.
  const batteryPct = useArmazenamentoRecarga(s => s.socPct);
  const { locked, defrost, climateOn, toggleLock, toggleDefrost, toggleClimate, goCharging, goAnalytics } = useControlesVeiculo();
  const { soc, onScroll, imageStyle, greetStyle, batteryStyle, barStyle } = useMovimentoInicio(batteryPct);

  const trend = obterSerie('efficiency', 'week');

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
          <DegradeSuave color={colors.background} direction="up" style={{ height: insets.top + 110 }} />
          <DegradeSuave color={colors.background} direction="down" style={{ top: heroH * 0.45, height: heroH * 0.55 + 1 }} />

          <View style={[styles.header, { top: insets.top + spacing.sm }]}>
            <Texto variant="headline" style={styles.brand}>
              EV{' '}
              <Texto variant="headline" color="primary">
                COMMAND
              </Texto>
            </Texto>
            <Pressable accessibilityRole="button" accessibilityLabel={t('home.notifications')} hitSlop={12} style={styles.bell}>
              <Bell size={iconSize.md} color={colors.textPrimary} />
              <View style={styles.bellDot} />
            </Pressable>
          </View>

          <Animated.View style={[styles.greeting, greetStyle]}>
            <Texto variant="callout" color="textSecondary" style={styles.greetingLabel}>
              {t('home.greeting', { name: firstName.toUpperCase() })}
            </Texto>
            <Texto variant="title1">{vehicle.name}</Texto>
            <View style={styles.status}>
              <View style={styles.dot} />
              <Texto variant="caption" color="textSecondary">
                {t('home.status')}
              </Texto>
            </View>
          </Animated.View>
        </View>

        {/* Bateria: números grandes e barra animada */}
        <Animated.View style={[styles.section, batteryStyle]}>
          <View style={styles.batteryRow}>
            <View>
              <PercentualAnimado value={soc} initial={batteryPct} align="left" />
              <Texto variant="caption" color="textSecondary">
                {t('home.battery')}
              </Texto>
            </View>
            <View style={styles.rangeBox}>
              <Texto style={styles.range}>
                {autonomiaKm(batteryPct)}{' '}
                <Texto variant="headline" color="textSecondary">
                  km
                </Texto>
              </Texto>
              <Texto variant="caption" color="textSecondary">
                {t('home.estimatedRange')}
              </Texto>
            </View>
          </View>
          <View style={styles.track}>
            <Animated.View style={[styles.fill, barStyle]} />
          </View>
        </Animated.View>

        <View style={[styles.section, styles.actions]}>
          <AcaoRapida
            onPress={toggleLock}
            active={locked}
            icon={
              locked ? <Lock size={iconSize.lg} color={colors.textPrimary} /> : <LockOpen size={iconSize.lg} color={colors.textPrimary} />
            }
            label={locked ? t('home.locked') : t('home.unlocked')}
          />
          <AcaoRapida
            onPress={toggleClimate}
            active={climateOn}
            icon={<Fan size={iconSize.lg} color={colors.textPrimary} />}
            label={climateOn ? t('home.cooling') : t('home.climate')}
          />
          <AcaoRapida onPress={goCharging} icon={<Zap size={iconSize.lg} color={colors.energy} />} label={t('home.charge')} />
          <AcaoRapida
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
              <Texto variant="headline">{t('home.consumption')}</Texto>
              <Texto variant="caption" color="textSecondary">
                {t('home.consumptionSubtitle', { value: vehicle.consumptionKwhPer100 })}
              </Texto>
            </View>
            <View style={styles.consRight}>
              <IndicadorTendencia pct={vehicle.consumptionChangePct} goodWhenDown />
              <ChevronRight size={iconSize.md} color={colors.textSecondary} />
            </View>
          </View>
          <GraficoSuave values={trend.values} height={90} compact color={colors.primary} />
        </Pressable>
      </Animated.ScrollView>
    </View>
  );
}
