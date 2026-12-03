import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { ChipProps } from './Chip.types';
import { styles } from './Chip.styles';

export function Chip({ label, active, onPress, icon }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.chip, active && styles.active]}
    >
      {icon}
      <AppText variant="callout">{label}</AppText>
    </Pressable>
  );
}
