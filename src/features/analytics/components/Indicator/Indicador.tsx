import React from 'react';
import { View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { IndicadorProps } from './Indicador.tipos';
import { styles } from './Indicador.estilos';

export function Indicador({ icon, value, unit, label }: IndicadorProps) {
  return (
    <View style={styles.indicator}>
      {icon}
      <Texto style={styles.value}>
        {value}
        <Texto variant="callout" color="textSecondary">
          {' '}
          {unit}
        </Texto>
      </Texto>
      <Texto variant="caption" color="textSecondary">
        {label}
      </Texto>
    </View>
  );
}
