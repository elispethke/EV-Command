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
};

export type TabScreenNavigation = BottomTabNavigationProp<TabParamList>;
