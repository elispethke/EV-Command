import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { SegmentedControlProps } from './SegmentedControl.types';
import { styles } from './SegmentedControl.styles';

// Genérico: o tipo T garante que onChange só receba valores válidos das opções.
export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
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
            <AppText variant="callout">{option.label}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
