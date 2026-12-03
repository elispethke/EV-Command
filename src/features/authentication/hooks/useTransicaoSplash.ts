import { useCallback, useEffect, useState } from 'react';
import { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useArmazenamentoAutenticacao } from '@/features/authentication/store/armazenamentoAutenticacao';
import { SPLASH_MIN_MS } from '@/features/authentication/constants/splash';

// Orquestra a abertura: logo entra, a Splash espera o Firebase responder e a duração mínima,
// e sai com um fade+zoom. Usuário autenticado entra direto; os demais deslizam para entrar.
export function useTransicaoSplash() {
  const initializing = useArmazenamentoAutenticacao(s => s.initializing);
  const user = useArmazenamentoAutenticacao(s => s.user);
  const finishIntro = useArmazenamentoAutenticacao(s => s.finishIntro);
  const [minElapsed, setMinElapsed] = useState(false);
  const logo = useSharedValue(0);
  const exit = useSharedValue(1);

  useEffect(() => {
    logo.value = withDelay(300, withTiming(1, { duration: 1200, easing: Easing.out(Easing.cubic) }));
    const id = setTimeout(() => setMinElapsed(true), SPLASH_MIN_MS);
    return () => clearTimeout(id);
  }, [logo]);

  // Saída cinematográfica: a cena esmaece e dá um leve zoom antes de entregar o app.
  const leave = useCallback(() => {
    exit.value = withTiming(0, { duration: 600, easing: Easing.in(Easing.quad) }, ok => {
      if (ok) runOnJS(finishIntro)();
    });
  }, [exit, finishIntro]);

  const ready = !initializing && minElapsed;
  useEffect(() => {
    if (ready && user) leave();
  }, [ready, user, leave]); // usuário autenticado entra direto

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logo.value,
    transform: [{ translateY: (1 - logo.value) * 18 }, { scale: 0.94 + logo.value * 0.06 }],
  }));
  const sceneStyle = useAnimatedStyle(() => ({ opacity: exit.value, transform: [{ scale: 1 + (1 - exit.value) * 0.06 }] }));

  return { showSlideToEnter: ready && !user, leave, logoStyle, sceneStyle };
}
