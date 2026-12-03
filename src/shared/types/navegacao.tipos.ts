import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Tipagem das rotas: navigation.navigate('ChargingSession') só compila para rotas existentes.
// ChargingSession vive dentro do navegador de abas (sem ícone na barra) para que a barra
// continue visível, como na referência, com nenhuma aba ativa.
export type ParametrosAbas = {
  Home: undefined;
  Stations: undefined;
  Route: undefined;
  Analytics: undefined;
  Profile: undefined;
  ChargingSession: undefined;
  // Telas internas do Profile: ficam no mesmo navegador (barra visível), sem ícone próprio.
  EditProfile: undefined;
  MyVehicle: undefined;
  Notifications: undefined;
  Preferences: undefined;
  Security: undefined;
  Help: undefined;
};

export type NavegacaoTelaAba = BottomTabNavigationProp<ParametrosAbas>;

// Pilha de autenticação (usuário sem sessão).
export type ParametrosPilhaAutenticacao = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type NavegacaoPilhaAutenticacao = NativeStackNavigationProp<ParametrosPilhaAutenticacao>;
