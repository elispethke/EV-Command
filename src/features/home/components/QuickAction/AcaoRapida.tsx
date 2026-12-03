import React from 'react';
import { Pressable } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { AcaoRapidaProps } from './AcaoRapida.tipos';
import { styles } from './AcaoRapida.estilos';

export function AcaoRapida({ icon, label, onPress, active }: AcaoRapidaProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={active === undefined ? 'button' : 'switch'}
      accessibilityState={active === undefined ? undefined : { checked: active }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.action, active && styles.actionActive, pressed && styles.pressed]}
    >
      {icon}
      <Texto variant="caption" color={active ? 'textPrimary' : 'textSecondary'}>
        {label}
      </Texto>
    </Pressable>
  );
}
