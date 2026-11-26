import React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../theme';
import { DashboardScreen } from '../screens/DashboardScreen';
import { StationsScreen } from '../screens/StationsScreen';
import { RoutePlannerScreen } from '../screens/RoutePlannerScreen';
import { AnalyticsScreen } from '../screens/AnalyticsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { ChargingSessionScreen } from '../screens/ChargingSessionScreen';
import { TabBar } from './TabBar';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

// Tema de navegação alinhado ao design system: evita flash branco entre transições.
const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.surface, border: colors.border, primary: colors.primary, text: colors.textPrimary },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      {/* backBehavior="history": o histórico é deduplicado (não é uma pilha completa).
          Por isso a volta passa por useGoBack, que tem fallback para Home. */}
      <Tab.Navigator backBehavior="history" tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}>
        <Tab.Screen name="Home" component={DashboardScreen} />
        <Tab.Screen name="Stations" component={StationsScreen} />
        <Tab.Screen name="Route" component={RoutePlannerScreen} />
        <Tab.Screen name="Analytics" component={AnalyticsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
        <Tab.Screen name="ChargingSession" component={ChargingSessionScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
