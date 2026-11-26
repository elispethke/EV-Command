import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface MiniBarChartProps {
  values: number[];
  height?: number;
}

export function MiniBarChart({ values, height = 36 }: MiniBarChartProps) {
  const max = Math.max(...values, 1); // evita divisão por zero com lista vazia/zerada
  return (
    <View style={[styles.row, { height }]}>
      {values.map((v, i) => (
        // índice como key é seguro aqui: a lista é estática e só leitura.
        <View key={i} style={[styles.bar, { height: Math.max(3, (v / max) * height) }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 5 },
  bar: { width: 5, borderRadius: 2, backgroundColor: colors.primary },
});
