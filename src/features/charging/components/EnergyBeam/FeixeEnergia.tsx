import React, { useEffect } from 'react';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Ellipse, LinearGradient, Polygon, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '@/shared/theme';
import { ParticulasEnergia } from '@/features/charging/components/EnergyParticles';
import { FeixeEnergiaProps } from './FeixeEnergia.tipos';
import { styles } from './FeixeEnergia.estilos';

// Feixe de luz sob o anel: gradiente de transparência + pulsação de intensidade
// (opacidade animada na thread de UI via useAnimatedStyle) + partículas atravessando.
export function FeixeEnergia({ width, height, active }: FeixeEnergiaProps) {
  const pulse = useSharedValue(0.7);

  useEffect(() => {
    if (!active) {
      cancelAnimation(pulse);
      pulse.value = withTiming(0.35, { duration: 400 });
      return undefined;
    }
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1700, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.65, { duration: 1700, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
    return () => cancelAnimation(pulse);
  }, [active, pulse]);

  const style = useAnimatedStyle(() => ({ opacity: pulse.value }));
  const mid = width / 2;

  return (
    <Animated.View style={[{ width, height }, styles.beam, style]} pointerEvents="none">
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="beamBody" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.energy} stopOpacity="0.38" />
            <Stop offset="1" stopColor={colors.energy} stopOpacity="0" />
          </LinearGradient>
          <LinearGradient id="beamCore" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.textPrimary} stopOpacity="0.55" />
            <Stop offset="0.5" stopColor={colors.energy} stopOpacity="0.25" />
            <Stop offset="1" stopColor={colors.energy} stopOpacity="0" />
          </LinearGradient>
          <RadialGradient id="beamHalo" cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={colors.energy} stopOpacity="0.5" />
            <Stop offset="1" stopColor={colors.energy} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Ellipse cx={mid} cy={2} rx={width * 0.2} ry={9} fill="url(#beamHalo)" />
        <Polygon
          points={`${mid - width * 0.16},0 ${mid + width * 0.16},0 ${mid + width * 0.3},${height} ${mid - width * 0.3},${height}`}
          fill="url(#beamBody)"
        />
        <Polygon
          points={`${mid - width * 0.05},0 ${mid + width * 0.05},0 ${mid + width * 0.12},${height} ${mid - width * 0.12},${height}`}
          fill="url(#beamCore)"
        />
        <ParticulasEnergia
          count={8}
          x0={mid - width * 0.2}
          x1={mid + width * 0.2}
          yBottom={height}
          yTop={0}
          seed={7}
          color={colors.textPrimary}
          active={active}
          minSize={0.8}
          maxSize={1.8}
        />
      </Svg>
    </Animated.View>
  );
}
