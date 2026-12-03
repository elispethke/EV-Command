import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { colors } from '@/shared/theme';
import { AppText } from '@/shared/components/AppText';
import { ButtonProps } from './Button.types';
import { styles } from './Button.styles';

export function Button({ label, onPress, variant = 'primary', icon, loading, disabled, testID }: ButtonProps) {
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
          <AppText variant="headline">{label}</AppText>
        </View>
      )}
    </Pressable>
  );
}
