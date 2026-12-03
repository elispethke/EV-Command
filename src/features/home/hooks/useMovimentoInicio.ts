import { useEffect } from 'react';
import {
  Easing,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

// Animação dos números da Home: `soc` acompanha a bateria compartilhada com transição suave.
// Tudo roda na UI thread, sem re-render do React.
export function useMovimentoInicio(batteryPct: number) {
  const reduceMotion = useReducedMotion();

  // scrollY alimenta o parallax: a foto desloca 35% da velocidade do scroll (profundidade discreta)
  // e amplia no overscroll.
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler(e => {
    scrollY.value = e.contentOffset.y;
  });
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
      { scale: 1.12 - 0.12 * entry.value + (scrollY.value < 0 ? -scrollY.value / 900 : 0) },
    ],
  }));
  const greetStyle = useAnimatedStyle(() => ({
    opacity: withDelay(250, withTiming(entry.value, { duration: 500 })),
    transform: [{ translateY: (1 - entry.value) * 24 }],
  }));
  const batteryStyle = useAnimatedStyle(() => ({
    opacity: withDelay(450, withTiming(entry.value, { duration: 500 })),
    transform: [{ translateY: (1 - entry.value) * 24 }],
  }));
  const barStyle = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, soc.value))}%` }));

  return { soc, onScroll, imageStyle, greetStyle, batteryStyle, barStyle };
}
