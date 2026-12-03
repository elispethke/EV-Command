import React from 'react';
import { Pressable, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Texto } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize, sizes, spacing } from '@/shared/theme';
import { ParametrosAbas } from '@/shared/types';
import { PARENT_TAB } from '@/app/navigation/constantes';
import { TABS } from './BarraAbas.constantes';
import { styles } from './BarraAbas.estilos';

// Barra própria (em vez da padrão) para reproduzir a referência: ícone + label,
// ativo em vermelho, fundo "surface" com borda superior sutil.
export function BarraAbas({ state, navigation }: BottomTabBarProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.sm), height: sizes.tabBarHeight + insets.bottom }]}
    >
      {state.routes.map(route => {
        const meta = TABS[route.name as keyof typeof TABS];
        if (!meta) return null; // rotas sem ícone (ChargingSession) não aparecem na barra
        const { labelKey, Icon } = meta;
        const label = t(labelKey);
        const current = state.routes[state.index].name as keyof ParametrosAbas;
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
            style={styles.item}
          >
            <Icon size={iconSize.lg} color={color} />
            <Texto variant="caption" style={{ color }}>
              {label}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
