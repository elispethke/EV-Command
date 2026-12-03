import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, ClipPath, Defs, G } from 'react-native-svg';
import { Zap } from 'lucide-react-native';
import { useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { Texto } from '@/shared/components/AppText';
import { PercentualAnimado } from '@/shared/components/AnimatedPercent';
import { FeixeEnergia } from '@/features/charging/components/EnergyBeam';
import { ParticulasEnergia } from '@/features/charging/components/EnergyParticles';
import { OndasEnergia } from '@/features/charging/components/EnergyWaves';
import { CENTER, CIRCUMFERENCE, INNER, RADIUS, RING, STATUS_KEYS, STROKE, WIDTH } from './VisualRecarga.constantes';
import { VisualRecargaProps } from './VisualRecarga.tipos';
import { styles } from './VisualRecarga.estilos';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Todos os efeitos leem o MESMO SharedValue (`progress`): anel, ondas e número ficam
// sincronizados porque derivam do percentual vindo do estado, não de timers independentes.
export function VisualRecarga({ pct, status }: VisualRecargaProps) {
  const { t } = useTranslation();
  const label = t(STATUS_KEYS[status]);
  const reduceMotion = useReducedMotion(); // respeita "Reduzir Movimento" do sistema
  const active = status === 'charging' && !reduceMotion;

  const progress = useSharedValue(pct);
  const glow = useSharedValue(0.6);

  useEffect(() => {
    // Transição fluida quando o percentual muda (18 → 19 → 20).
    progress.value = reduceMotion ? pct : withTiming(pct, { duration: 900, easing: Easing.out(Easing.cubic) });
  }, [pct, progress, reduceMotion]);

  useEffect(() => {
    if (!active) {
      cancelAnimation(glow);
      glow.value = withTiming(status === 'paused' ? 0.25 : 0.6, { duration: 400 });
      return undefined;
    }
    // Pulsação de intensidade do brilho (respiração lenta, não pisca).
    glow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.5, { duration: 1900, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
    return () => cancelAnimation(glow);
  }, [active, status, glow]);

  const ringProps = useAnimatedProps(() => ({ strokeDasharray: `${(progress.value / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}` }));
  const glowProps = useAnimatedProps(() => ({
    strokeDasharray: `${(progress.value / 100) * CIRCUMFERENCE} ${CIRCUMFERENCE}`,
    opacity: glow.value * 0.22, // halo discreto: o brilho sutil vem da pulsação, não da espessura
  }));

  return (
    <View
      style={styles.wrap}
      accessibilityRole="progressbar"
      accessibilityLabel={t('charging.a11yProgress', { status: label, pct: Math.round(pct) })}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct) }}
    >
      <View style={styles.ring}>
        <Svg width={WIDTH} height={RING}>
          <Defs>
            <ClipPath id="innerClip">
              <Circle cx={CENTER} cy={RING / 2} r={INNER} />
            </ClipPath>
          </Defs>
          <Circle cx={CENTER} cy={RING / 2} r={RADIUS} stroke={colors.border} strokeWidth={STROKE} fill="none" />
          <G clipPath="url(#innerClip)">
            <OndasEnergia cx={CENTER} cy={RING / 2} radius={INNER} level={progress} active={active} fill={colors.energy} />
            <ParticulasEnergia
              count={14}
              x0={CENTER - INNER * 0.8}
              x1={CENTER + INNER * 0.8}
              yBottom={RING / 2 + INNER}
              yTop={RING / 2 - INNER * 0.5}
              seed={42}
              color={colors.energy}
              active={active}
            />
          </G>
          <AnimatedCircle
            cx={CENTER}
            cy={RING / 2}
            r={RADIUS}
            stroke={colors.energy}
            strokeWidth={STROKE + 14}
            fill="none"
            strokeLinecap="butt"
            rotation={-90}
            origin={`${CENTER}, ${RING / 2}`}
            animatedProps={glowProps}
          />
          <AnimatedCircle
            cx={CENTER}
            cy={RING / 2}
            r={RADIUS}
            stroke={colors.energy}
            strokeWidth={STROKE}
            fill="none"
            strokeLinecap="round"
            rotation={-90}
            origin={`${CENTER}, ${RING / 2}`}
            animatedProps={ringProps}
          />
        </Svg>
        <View style={styles.center} pointerEvents="none">
          <Zap size={22} color={colors.textPrimary} fill={colors.textPrimary} />
          <Texto variant="callout" color="textSecondary">
            {label}
          </Texto>
          <PercentualAnimado value={progress} initial={pct} />
        </View>
      </View>
      <View style={styles.beam}>
        <FeixeEnergia width={WIDTH} height={84} active={active} />
      </View>
    </View>
  );
}
