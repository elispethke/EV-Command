import React from 'react';
import { View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { MetricaRotaProps } from './MetricaRota.tipos';
import { styles } from './MetricaRota.estilos';

export function MetricaRota({ value, label }: MetricaRotaProps) {
  return (
    <View style={styles.metric}>
      <Texto style={styles.value}>{value}</Texto>
      <Texto variant="caption" color="textSecondary" style={styles.label}>
        {label}
      </Texto>
    </View>
  );
}
