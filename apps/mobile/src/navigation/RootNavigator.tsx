import React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { colors } from '../theme';
import { SplashScreen } from '../features/auth/screens/SplashScreen';
import { useAuthStore } from '../features/auth/authStore';
import { useAuthBootstrap } from '../features/auth/useAuthBootstrap';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

// Tema de navegação alinhado ao design system: evita flash branco entre transições.
const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.surface, border: colors.border, primary: colors.primary, text: colors.textPrimary },
};

// Porteiro de rotas. A decisão só acontece depois que a Splash terminou, e a Splash só termina
// depois que o Firebase respondeu (initializing=false): Home e Login nunca "piscam" antes da verificação.
// Como cada navegador é montado só para o seu estado, o usuário autenticado não consegue "voltar" ao Login
// (nem o contrário), e as telas principais não existem sem sessão.
export function RootNavigator() {
  useAuthBootstrap();
  const introDone = useAuthStore((s) => s.introDone);
  const user = useAuthStore((s) => s.user);
  if (!introDone) return <SplashScreen />;
  return (
    <NavigationContainer theme={navTheme} key={user ? 'main' : 'auth'}>
      {user ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
