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
import { EditProfileScreen } from '../screens/profile/EditProfileScreen';
import { HelpScreen } from '../screens/profile/HelpScreen';
import { MyVehicleScreen } from '../screens/profile/MyVehicleScreen';
import { NotificationsScreen } from '../screens/profile/NotificationsScreen';
import { PreferencesScreen } from '../screens/profile/PreferencesScreen';
import { SecurityScreen } from '../screens/profile/SecurityScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { useSettingsStore } from '../store/settingsStore';
import { TabBar } from './TabBar';
import { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

// Tema de navegação alinhado ao design system: evita flash branco entre transições.
const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.surface, border: colors.border, primary: colors.primary, text: colors.textPrimary },
};

export function RootNavigator() {
  const loggedIn = useSettingsStore((s) => s.loggedIn);
  // Sem sessão: só a tela de login. Ao sair do Profile o usuário cai aqui (e a navegação é remontada).
  if (!loggedIn) return <LoginScreen />;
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
        <Tab.Screen name="EditProfile" component={EditProfileScreen} />
        <Tab.Screen name="MyVehicle" component={MyVehicleScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="Preferences" component={PreferencesScreen} />
        <Tab.Screen name="Security" component={SecurityScreen} />
        <Tab.Screen name="Help" component={HelpScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
