import React from 'react';
import { TextInput } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import { AnimatedPercentProps, NativeTextProps } from './AnimatedPercent.types';
import { styles } from './AnimatedPercent.styles';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput as React.ComponentType<NativeTextProps>);

// Número que "rola" de 18% → 19% → 20% sem re-renderizar o React a cada frame.
export function AnimatedPercent({ value, initial, align = 'center' }: AnimatedPercentProps) {
  const animatedProps = useAnimatedProps(() => ({ text: `${Math.round(value.value)}%` }));
  return (
    <AnimatedTextInput
      editable={false}
      pointerEvents="none"
      defaultValue={`${Math.round(initial)}%`}
      animatedProps={animatedProps}
      style={[styles.text, align === 'left' && styles.left]}
      accessibilityRole="text"
    />
  );
}
