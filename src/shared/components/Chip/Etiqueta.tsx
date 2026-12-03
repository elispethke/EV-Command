import React from 'react';
import { Pressable } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { EtiquetaProps } from './Etiqueta.tipos';
import { styles } from './Etiqueta.estilos';

export function Etiqueta({ label, active, onPress, icon }: EtiquetaProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.chip, active && styles.active]}
    >
      {icon}
      <Texto variant="callout">{label}</Texto>
    </Pressable>
  );
}
