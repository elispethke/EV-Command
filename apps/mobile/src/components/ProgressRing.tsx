import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Zap } from 'lucide-react-native';
import { colors } from '../theme';
import { AppText } from './AppText';

interface ProgressRingProps {
  value: number; // 0..100
  size?: number;
  label?: string;
}

export function ProgressRing({ value, size = 168, label = 'Charging' }: ProgressRingProps) {
  const stroke = 12;
  // Reserva 12 px de margem para o anel de brilho (traço mais grosso) não ser cortado pelo SVG.
  const r = (size - stroke - 12) / 2;
  const circumference = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value));
  const dash = (pct / 100) * circumference;
  const center = size / 2;

  return (
    <View style={{ width: size, height: size }} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        {/* Anel de brilho: mesma geometria, traço mais grosso e transparente. Simula o "glow" da referência. */}
        <Circle cx={center} cy={center} r={r} stroke={colors.energyGlow} strokeWidth={stroke + 10} fill="none"
          strokeDasharray={`${dash} ${circumference}`} strokeLinecap="round" rotation={-90} origin={`${center}, ${center}`} />
        <Circle cx={center} cy={center} r={r} stroke={colors.border} strokeWidth={stroke} fill="none" />
        <Circle cx={center} cy={center} r={r} stroke={colors.energy} strokeWidth={stroke} fill="none"
          strokeDasharray={`${dash} ${circumference}`} strokeLinecap="round" rotation={-90} origin={`${center}, ${center}`} />
      </Svg>
      <View style={styles.center}>
        <Zap size={22} color={colors.textPrimary} fill={colors.textPrimary} />
        <AppText variant="callout">{label}</AppText>
        <AppText variant="display">{Math.round(pct)}%</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' } });
