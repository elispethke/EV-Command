import React from 'react';
import { View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { RouteMetricProps } from './RouteMetric.types';
import { styles } from './RouteMetric.styles';

export function RouteMetric({ value, label }: RouteMetricProps) {
  return (
    <View style={styles.metric}>
      <AppText style={styles.value}>{value}</AppText>
      <AppText variant="caption" color="textSecondary" style={styles.label}>
        {label}
      </AppText>
    </View>
  );
}
