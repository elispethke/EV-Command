import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '@/shared/theme';
import { ParametrosPilhaAutenticacao } from '@/shared/types';
import { TelaEsqueciSenha, TelaLogin, TelaCadastro } from '@/features/authentication';

const Stack = createNativeStackNavigator<ParametrosPilhaAutenticacao>();

export function NavegadorAutenticacao() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false, animation: 'fade_from_bottom', contentStyle: { backgroundColor: colors.black } }}
    >
      <Stack.Screen name="Login" component={TelaLogin} />
      <Stack.Screen name="Register" component={TelaCadastro} />
      <Stack.Screen name="ForgotPassword" component={TelaEsqueciSenha} />
    </Stack.Navigator>
  );
}
