import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, FadeIn, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../../components/AppText';
import { colors, sizes, spacing } from '../../../theme';
import { useAuthStore } from '../authStore';
import { AuthBackground } from '../components/AuthBackground';
import { BrandLogo } from '../components/BrandLogo';
import { SlideToEnter } from '../components/SlideToEnter';

const MIN_MS = 2200; // sessão já válida: a abertura dura só o suficiente para a logo aparecer

export function SplashScreen() {
  const initializing = useAuthStore((s) => s.initializing);
  const user = useAuthStore((s) => s.user);
  const finishIntro = useAuthStore((s) => s.finishIntro);
  const [minElapsed, setMinElapsed] = useState(false);
  const logo = useSharedValue(0);
  const exit = useSharedValue(1);

  useEffect(() => {
    logo.value = withDelay(300, withTiming(1, { duration: 1200, easing: Easing.out(Easing.cubic) }));
    const id = setTimeout(() => setMinElapsed(true), MIN_MS);
    return () => clearTimeout(id);
  }, [logo]);

  // Saída cinematográfica: a cena esmaece e dá um leve zoom antes de entregar o app.
  const leave = useCallback(() => {
    exit.value = withTiming(0, { duration: 600, easing: Easing.in(Easing.quad) }, (ok) => { if (ok) runOnJS(finishIntro)(); });
  }, [exit, finishIntro]);

  const ready = !initializing && minElapsed;
  useEffect(() => { if (ready && user) leave(); }, [ready, user, leave]); // usuário autenticado entra direto

  const logoStyle = useAnimatedStyle(() => ({ opacity: logo.value, transform: [{ translateY: (1 - logo.value) * 18 }, { scale: 0.94 + logo.value * 0.06 }] }));
  const sceneStyle = useAnimatedStyle(() => ({ opacity: exit.value, transform: [{ scale: 1 + (1 - exit.value) * 0.06 }] }));

  return (
    <Animated.View style={[styles.root, sceneStyle]}>
      <AuthBackground variant="splash" />
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.brand, logoStyle]}>
          <BrandLogo size="lg" />
          <AppText variant="callout" style={styles.tagline}>YOUR ELECTRIC{'\n'}DRIVING COMPANION</AppText>
        </Animated.View>
        <View style={styles.bottom}>
          {ready && !user ? <Animated.View entering={FadeIn.duration(600)}><SlideToEnter onComplete={leave} /></Animated.View> : null}
        </View>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  safe: { flex: 1, justifyContent: 'space-between' },
  brand: { alignItems: 'center', gap: spacing.lg, marginTop: spacing.xxxl * 2 },
  tagline: { textAlign: 'center', letterSpacing: 5, lineHeight: 22, color: colors.textSecondary },
  bottom: { height: 120, justifyContent: 'center', paddingHorizontal: sizes.screenPadding },
});
