import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@/shared/theme';
import { TabParamList } from '@/shared/types';
import { AnalyticsScreen } from '@/features/analytics';
import { ChargingSessionScreen } from '@/features/charging';
import { HomeScreen } from '@/features/home';
import {
  EditProfileScreen,
  HelpScreen,
  MyVehicleScreen,
  NotificationsScreen,
  PreferencesScreen,
  ProfileScreen,
  SecurityScreen,
} from '@/features/profile';
import { RoutePlannerScreen } from '@/features/route-planner';
import { StationsScreen } from '@/features/stations';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { TabBar } from './TabBar';

const Tab = createBottomTabNavigator<TabParamList>();

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

export function MainNavigator() {
  return (
    <>
      {/* backBehavior="history": o histórico é deduplicado (não é uma pilha completa).
          Por isso a volta passa por useGoBack, que tem fallback para Home. */}
      <Tab.Navigator
        backBehavior="history"
        tabBar={renderTabBar}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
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
    </>
  );
}
