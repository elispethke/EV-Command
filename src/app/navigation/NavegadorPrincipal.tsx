import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@/shared/theme';
import { ParametrosAbas } from '@/shared/types';
import { TelaAnalises } from '@/features/analytics';
import { TelaSessaoRecarga } from '@/features/charging';
import { TelaInicio } from '@/features/home';
import {
  TelaEditarPerfil,
  TelaAjuda,
  TelaMeuVeiculo,
  TelaNotificacoes,
  TelaPreferencias,
  TelaPerfil,
  TelaSeguranca,
} from '@/features/profile';
import { TelaRota } from '@/features/route';
import { TelaEstacoes } from '@/features/stations';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BarraAbas } from './TabBar';

const Tab = createBottomTabNavigator<ParametrosAbas>();

const renderTabBar = (props: BottomTabBarProps) => <BarraAbas {...props} />;

export function NavegadorPrincipal() {
  return (
    <>
      {/* backBehavior="history": o histórico é deduplicado (não é uma pilha completa).
          Por isso a volta passa por useVoltar, que tem fallback para Home. */}
      <Tab.Navigator
        backBehavior="history"
        tabBar={renderTabBar}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
      >
        <Tab.Screen name="Home" component={TelaInicio} />
        <Tab.Screen name="Stations" component={TelaEstacoes} />
        <Tab.Screen name="Route" component={TelaRota} />
        <Tab.Screen name="Analytics" component={TelaAnalises} />
        <Tab.Screen name="Profile" component={TelaPerfil} />
        <Tab.Screen name="ChargingSession" component={TelaSessaoRecarga} />
        <Tab.Screen name="EditProfile" component={TelaEditarPerfil} />
        <Tab.Screen name="MyVehicle" component={TelaMeuVeiculo} />
        <Tab.Screen name="Notifications" component={TelaNotificacoes} />
        <Tab.Screen name="Preferences" component={TelaPreferencias} />
        <Tab.Screen name="Security" component={TelaSeguranca} />
        <Tab.Screen name="Help" component={TelaAjuda} />
      </Tab.Navigator>
    </>
  );
}
