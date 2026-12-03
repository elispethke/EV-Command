import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { colors } from '@/shared/theme';
import { Texto } from '@/shared/components/AppText';
import { BotaoProps } from './Botao.tipos';
import { styles } from './Botao.estilos';

export function Botao({ label, onPress, variant = 'primary', icon, loading, disabled, testID }: BotaoProps) {
  const isPrimary = variant === 'primary';
  const inactive = disabled || loading;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        inactive && styles.inactive,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.textPrimary} />
      ) : (
        <View style={styles.row}>
          {icon}
          <Texto variant="headline">{label}</Texto>
        </View>
      )}
    </Pressable>
  );
}
