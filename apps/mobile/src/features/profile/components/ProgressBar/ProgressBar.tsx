import React from 'react';
import { View } from 'react-native';
import { colors } from '@/shared/theme';
import { ProgressBarProps } from './ProgressBar.types';
import { styles } from './ProgressBar.styles';

export function ProgressBar({ value, color = 'energy' }: ProgressBarProps) {
  // Clamp: dados vindos da API/WebSocket nunca devem quebrar o layout.
  const pct = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: colors[color] }]} />
    </View>
  );
}
