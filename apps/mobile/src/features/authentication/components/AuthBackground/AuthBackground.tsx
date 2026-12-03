import React, { useEffect } from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { GradientFade } from '@/shared/components/GradientFade';
import { colors } from '@/shared/theme';
import { AuthBackgroundProps } from './AuthBackground.types';
import { styles } from './AuthBackground.styles';

const photo = require('@/assets/images/splash-car.jpg');

// "Câmera" lenta sobre a fotografia: push-in contínuo + faixa de luz vermelha cruzando a cena.
// Tudo na UI thread (Reanimated); com Reduzir Movimento a cena fica estática.
export function AuthBackground({ variant }: AuthBackgroundProps) {
  const { width, height } = useWindowDimensions();
  const reduce = useReducedMotion();
  const push = useSharedValue(0);
  const sweep = useSharedValue(0);
  const glow = useSharedValue(0.6);
  const splash = variant === 'splash';

  useEffect(() => {
    if (reduce) return;
    push.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 9000, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
    sweep.value = withRepeat(withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.quad) }), -1, false);
    glow.value = withRepeat(withSequence(withTiming(1, { duration: 1600 }), withTiming(0.55, { duration: 1600 })), -1, false);
    return () => {
      cancelAnimation(push);
      cancelAnimation(sweep);
      cancelAnimation(glow);
    };
  }, [push, sweep, glow, reduce]);

  const imgSize = splash ? width * 1.3 : width * 1.5;
  const imgOpacity = splash ? 1 : 0.65;
  const imgStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + push.value * 0.08 }, { translateX: (0.5 - push.value) * 14 }] }));
  const sweepStyle = useAnimatedStyle(() => ({
    opacity: 0.06 * Math.sin(sweep.value * Math.PI),
    transform: [{ translateX: (sweep.value - 0.5) * width * 1.6 }, { rotate: '18deg' }],
  }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value * 0.5 }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={styles.base} />
      <Animated.View
        style={[
          styles.photo,
          {
            width: imgSize,
            height: imgSize,
            top: splash ? height * 0.1 : -imgSize * 0.12,
            right: splash ? (width - imgSize) / 2 : -imgSize * 0.32,
          },
          imgStyle,
        ]}
      >
        <Image
          source={photo}
          style={{ width: imgSize, height: imgSize, opacity: imgOpacity }}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </Animated.View>
      {/* brilho pulsante vermelho sob o carro, como a luz refletida na estrada */}
      <Animated.View style={[styles.glow, { top: splash ? height * 0.5 : height * 0.02 }, glowStyle]}>
        <Svg width="100%" height="100%">
          <Defs>
            <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={colors.primary} stopOpacity="0.55" />
              <Stop offset="1" stopColor={colors.primary} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#glow)" />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.sweep, { height: height * 1.2 }, sweepStyle]} />
      <GradientFade color={colors.black} direction="up" strength={0.85} style={{ height: height * 0.5 }} />
      <GradientFade
        color={colors.black}
        direction="down"
        strength={0.8}
        style={{ top: height * (splash ? 0.44 : 0.3), height: height * (splash ? 0.56 : 0.7) }}
      />
    </View>
  );
}
