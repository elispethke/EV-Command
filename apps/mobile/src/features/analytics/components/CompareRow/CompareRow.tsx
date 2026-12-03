import React from 'react';
import { View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { CompareRowProps } from './CompareRow.types';
import { styles } from './CompareRow.styles';

export function CompareRow({ label, value, max, strong }: CompareRowProps) {
  const barOpacity = strong ? 1 : 0.45;
  return (
    <View style={styles.wrap}>
      <View style={styles.between}>
        <AppText variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>
          {label}
        </AppText>
        <AppText variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>
          {value.toFixed(1)} kWh/100 km
        </AppText>
      </View>
      <View style={styles.thin}>
        <View
          style={[
            styles.thinFill,
            { width: `${(value / max) * 100}%`, backgroundColor: strong ? colors.textPrimary : colors.textSecondary, opacity: barOpacity },
          ]}
        />
      </View>
    </View>
  );
}
