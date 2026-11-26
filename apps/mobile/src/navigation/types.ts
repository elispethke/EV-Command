import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

// Tipagem das rotas: navigation.navigate('ChargingSession') só compila para rotas existentes.
// ChargingSession vive dentro do navegador de abas (sem ícone na barra) para que a barra
// continue visível, como na referência, com nenhuma aba ativa.
export type TabParamList = {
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

// Qual aba aparece "ativa" quando uma tela oculta está aberta.
export const PARENT_TAB: Partial<Record<keyof TabParamList, keyof TabParamList>> = {
  EditProfile: 'Profile', MyVehicle: 'Profile', Notifications: 'Profile', Preferences: 'Profile', Security: 'Profile', Help: 'Profile',
};

export type TabScreenNavigation = BottomTabNavigationProp<TabParamList>;

// Pilha de autenticação (usuário sem sessão).
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};
