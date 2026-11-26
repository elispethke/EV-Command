import React, { useEffect } from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, interpolate, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { ChevronsRight } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { colors, radius, sizes } from '../../../theme';

const carThumb = require('../../../assets/car-thumb.jpg');
const THUMB_W = 104;
const THUMB_H = 56;
const PAD = 4;
const TRIGGER = 0.78; // fração do curso para concluir

interface SlideToEnterProps { onComplete: () => void }

// Botão deslizante: o "carro" é a alça. Gesture Handler + Reanimated: o arraste roda 100% na UI thread.
export function SlideToEnter({ onComplete }: SlideToEnterProps) {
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
    hint.value = withRepeat(withSequence(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) }), withTiming(0, { duration: 900 }), withTiming(0, { duration: 1400 })), -1, false);
  }, [hint, reduce]);

  const finish = () => onComplete();

  const pan = Gesture.Pan()
    .onUpdate((e) => { if (!done.value) x.value = Math.min(max, Math.max(0, e.translationX)); })
    .onEnd(() => {
      if (done.value) return;
      if (x.value >= max * TRIGGER) {
        done.value = true;
        x.value = withTiming(max, { duration: 160 }, (ok) => { if (ok) runOnJS(finish)(); });
      } else {
        x.value = withSpring(0, { damping: 16, stiffness: 180 });
      }
    });

  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value + hint.value * 10 }] }));
  const fillStyle = useAnimatedStyle(() => ({ width: x.value + THUMB_W + PAD }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [0, max * 0.5], [1, 0], 'clamp') }));

  return (
    <View accessible accessibilityRole="button" accessibilityLabel="Enter" accessibilityHint="Slide the car to the right to enter, or double tap"
      accessibilityActions={[{ name: 'activate', label: 'Enter' }]} onAccessibilityAction={() => finish()} style={[styles.track, { width: trackW }]}>
      <Animated.View style={[styles.fill, fillStyle]} />
      <Animated.View style={[styles.labelBox, labelStyle]} pointerEvents="none">
        <AppText style={styles.label}>Enter</AppText>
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

const styles = StyleSheet.create({
  track: { height: THUMB_H + PAD * 2, borderRadius: radius.full, backgroundColor: colors.fieldBg, borderWidth: 1, borderColor: colors.fieldBorder, justifyContent: 'center', overflow: 'hidden', alignSelf: 'center' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: colors.primarySoft, borderRadius: radius.full },
  labelBox: { position: 'absolute', left: THUMB_W + PAD * 3, right: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  label: { fontSize: 17, fontWeight: '600', letterSpacing: 2, color: colors.textPrimary },
  thumb: { position: 'absolute', left: PAD, width: THUMB_W, height: THUMB_H, borderRadius: radius.full, overflow: 'hidden', borderWidth: 1, borderColor: colors.primary, backgroundColor: colors.black },
  thumbImg: { width: '100%', height: '100%' },
});
