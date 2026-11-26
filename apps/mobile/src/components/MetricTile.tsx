import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { AppText } from './AppText';

interface MetricTileProps {
  icon?: React.ReactNode;
  value: string;
  label: string;
}

export function MetricTile({ icon, value, label }: MetricTileProps) {
  return (
    <View style={styles.tile}>
      <View style={styles.valueRow}>
        {icon}
        <AppText variant="headline">{value}</AppText>
      </View>
      <AppText variant="caption" color="textSecondary">{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, gap: spacing.xs, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
  valueRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
