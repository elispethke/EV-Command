import React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { colors } from '@/shared/theme';
import { TelaSplash, useInicializarAutenticacao, useArmazenamentoAutenticacao } from '@/features/authentication';
import { NavegadorAutenticacao } from './NavegadorAutenticacao';
import { NavegadorPrincipal } from './NavegadorPrincipal';

// Tema de navegação alinhado ao design system: evita flash branco entre transições.
const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    primary: colors.primary,
    text: colors.textPrimary,
  },
};

// Porteiro de rotas. A decisão só acontece depois que a Splash terminou, e a Splash só termina
// depois que o Firebase respondeu (initializing=false): Home e Login nunca "piscam" antes da verificação.
// Como cada navegador é montado só para o seu estado, o usuário autenticado não consegue "voltar" ao Login
// (nem o contrário), e as telas principais não existem sem sessão.
export function NavegadorRaiz() {
  useInicializarAutenticacao();
  const introDone = useArmazenamentoAutenticacao(s => s.introDone);
  const user = useArmazenamentoAutenticacao(s => s.user);
  if (!introDone) return <TelaSplash />;
  return (
    <NavigationContainer theme={navTheme} key={user ? 'main' : 'auth'}>
      {user ? <NavegadorPrincipal /> : <NavegadorAutenticacao />}
    </NavigationContainer>
  );
}
