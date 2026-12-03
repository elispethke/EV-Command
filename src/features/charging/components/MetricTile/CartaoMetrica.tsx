import React from 'react';
import { View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { CartaoMetricaProps } from './CartaoMetrica.tipos';
import { styles } from './CartaoMetrica.estilos';

export function CartaoMetrica({ icon, value, label }: CartaoMetricaProps) {
  return (
    <View style={styles.tile}>
      <View style={styles.valueRow}>
        {icon}
        <Texto variant="headline">{value}</Texto>
      </View>
      <Texto variant="caption" color="textSecondary">
        {label}
      </Texto>
    </View>
  );
}
