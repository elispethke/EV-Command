import React, { useEffect } from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { ChevronsRight } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { useTranslation } from '@/shared/i18n';
import { colors, sizes } from '@/shared/theme';
import { PAD, THUMB_W, TRIGGER } from './DeslizeParaEntrar.constantes';
import { DeslizeParaEntrarProps } from './DeslizeParaEntrar.tipos';
import { styles } from './DeslizeParaEntrar.estilos';

const carThumb = require('@/features/authentication/images/carro-miniatura.jpg');

// Botão deslizante: o "carro" é a alça. Gesture Handler + Reanimated: o arraste roda 100% na UI thread.
export function DeslizeParaEntrar({ onComplete }: DeslizeParaEntrarProps) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const reduce = useReducedMotion();
  const trackW = width - sizes.screenPadding * 4;
  const max = trackW - THUMB_W - PAD * 2;
  const x = useSharedValue(0);
  const hint = useSharedValue(0);
  const done = useSharedValue(false);

  // dica sutil: o carro "puxa" um pouco para a direita de tempos em tempos
  useEffect(() => {
    if (reduce) return;
    hint.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 900 }),
        withTiming(0, { duration: 1400 }),
      ),
      -1,
      false,
    );
  }, [hint, reduce]);

  const finish = () => onComplete();

  const pan = Gesture.Pan()
    .onUpdate(e => {
      if (!done.value) x.value = Math.min(max, Math.max(0, e.translationX));
    })
    .onEnd(() => {
      if (done.value) return;
      if (x.value >= max * TRIGGER) {
        done.value = true;
        x.value = withTiming(max, { duration: 160 }, ok => {
          if (ok) runOnJS(finish)();
        });
      } else {
        x.value = withSpring(0, { damping: 16, stiffness: 180 });
      }
    });

  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value + hint.value * 10 }] }));
  const fillStyle = useAnimatedStyle(() => ({ width: x.value + THUMB_W + PAD }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [0, max * 0.5], [1, 0], 'clamp') }));

  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={t('auth.splash.enter')}
      accessibilityHint={t('auth.splash.enterHint')}
      accessibilityActions={[{ name: 'activate', label: t('auth.splash.enter') }]}
      onAccessibilityAction={() => finish()}
      style={[styles.track, { width: trackW }]}
    >
      <Animated.View style={[styles.fill, fillStyle]} />
      <Animated.View style={[styles.labelBox, labelStyle]} pointerEvents="none">
        <Texto style={styles.label}>{t('auth.splash.enter')}</Texto>
        <ChevronsRight size={20} color={colors.textSecondary} />
      </Animated.View>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.thumb, thumbStyle]}>
          <Image source={carThumb} style={styles.thumbImg} resizeMode="cover" accessibilityIgnoresInvertColors />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}
