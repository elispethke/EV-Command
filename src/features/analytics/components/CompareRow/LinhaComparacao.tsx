import React from 'react';
import { View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { LinhaComparacaoProps } from './LinhaComparacao.tipos';
import { styles } from './LinhaComparacao.estilos';

export function LinhaComparacao({ label, value, max, strong }: LinhaComparacaoProps) {
  const barOpacity = strong ? 1 : 0.45;
  return (
    <View style={styles.wrap}>
      <View style={styles.between}>
        <Texto variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>
          {label}
        </Texto>
        <Texto variant="callout" color={strong ? 'textPrimary' : 'textSecondary'}>
          {value.toFixed(1)} kWh/100 km
        </Texto>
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
