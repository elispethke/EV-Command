import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, ColorToken, radius } from '../theme';

interface ProgressBarProps {
  value: number; // 0..100
  color?: ColorToken;
}

export function ProgressBar({ value, color = 'energy' }: ProgressBarProps) {
  // Clamp: dados vindos da API/WebSocket nunca devem quebrar o layout.
  const pct = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: colors[color] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: radius.full, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full },
});
