import React from 'react';
import { Pressable, View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { ControleSegmentadoProps } from './ControleSegmentado.tipos';
import { styles } from './ControleSegmentado.estilos';

// Genérico: o tipo T garante que onChange só receba valores válidos das opções.
export function ControleSegmentado<T extends string>({ options, value, onChange }: ControleSegmentadoProps<T>) {
  return (
    <View style={styles.track} accessibilityRole="tablist">
      {options.map(option => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            style={[styles.segment, active && styles.active]}
          >
            <Texto variant="callout">{option.label}</Texto>
          </Pressable>
        );
      })}
    </View>
  );
}
