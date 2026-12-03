import React from 'react';
import { View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { IndicatorProps } from './Indicator.types';
import { styles } from './Indicator.styles';

export function Indicator({ icon, value, unit, label }: IndicatorProps) {
  return (
    <View style={styles.indicator}>
      {icon}
      <AppText style={styles.value}>
        {value}
        <AppText variant="callout" color="textSecondary">
          {' '}
          {unit}
        </AppText>
      </AppText>
      <AppText variant="caption" color="textSecondary">
        {label}
      </AppText>
    </View>
  );
}
