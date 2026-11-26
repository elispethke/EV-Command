import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { ChartColumn, House, MapPin, Route as RouteIcon, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, iconSize, sizes, spacing } from '../theme';
import { AppText } from '../components/AppText';
import { PARENT_TAB, TabParamList } from './types';

const tabs: Record<'Home' | 'Stations' | 'Route' | 'Analytics' | 'Profile', { label: string; Icon: typeof House }> = {
  Home: { label: 'Home', Icon: House },
  Stations: { label: 'Stations', Icon: MapPin },
  Route: { label: 'Route', Icon: RouteIcon },
  Analytics: { label: 'Analytics', Icon: ChartColumn },
  Profile: { label: 'Profile', Icon: User },
};

// Barra própria (em vez da padrão) para reproduzir a referência: ícone + label,
// ativo em vermelho, fundo "surface" com borda superior sutil.
export function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View accessibilityRole="tablist" style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.sm), height: sizes.tabBarHeight + insets.bottom }]}>
      {state.routes.map((route) => {
        const meta = tabs[route.name as keyof typeof tabs];
        if (!meta) return null; // rotas sem ícone (ChargingSession) não aparecem na barra
        const { label, Icon } = meta;
        const current = state.routes[state.index].name as keyof TabParamList;
        const focused = route.name === (PARENT_TAB[current] ?? current);
        const color = focused ? colors.primary : colors.textSecondary;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            testID={`tab-${route.name}`}
            onPress={() => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!event.defaultPrevented && (!focused || route.name !== state.routes[state.index].name)) navigation.navigate(route.name);
            }}
            style={styles.item}>
            <Icon size={iconSize.lg} color={color} />
            <AppText variant="caption" style={{ color }}>{label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, paddingTop: spacing.sm },
  item: { flex: 1, alignItems: 'center', gap: spacing.xs },
});
