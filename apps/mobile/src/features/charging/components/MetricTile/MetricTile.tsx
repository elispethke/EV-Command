import React from 'react';
import { View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { MetricTileProps } from './MetricTile.types';
import { styles } from './MetricTile.styles';

export function MetricTile({ icon, value, label }: MetricTileProps) {
  return (
    <View style={styles.tile}>
      <View style={styles.valueRow}>
        {icon}
        <AppText variant="headline">{value}</AppText>
      </View>
      <AppText variant="caption" color="textSecondary">
        {label}
      </AppText>
    </View>
  );
}
