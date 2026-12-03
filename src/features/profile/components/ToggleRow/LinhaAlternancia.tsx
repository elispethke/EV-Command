import React from 'react';
import { Switch, View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { LinhaAlternanciaProps } from './LinhaAlternancia.tipos';
import { styles } from './LinhaAlternancia.estilos';

export function LinhaAlternancia({ label, hint, value, onChange, last }: LinhaAlternanciaProps) {
  return (
    <View style={[styles.row, !last && styles.divider]}>
      <View style={styles.text}>
        <Texto variant="body">{label}</Texto>
        {hint ? (
          <Texto variant="caption" color="textSecondary">
            {hint}
          </Texto>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ true: colors.energy, false: colors.border }}
        thumbColor={colors.textPrimary}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
}
