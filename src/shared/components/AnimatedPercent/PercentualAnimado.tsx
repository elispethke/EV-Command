import React from 'react';
import { TextInput } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import { PercentualAnimadoProps, NativeTextProps } from './PercentualAnimado.tipos';
import { styles } from './PercentualAnimado.estilos';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput as React.ComponentType<NativeTextProps>);

// Número que "rola" de 18% → 19% → 20% sem re-renderizar o React a cada frame.
export function PercentualAnimado({ value, initial, align = 'center' }: PercentualAnimadoProps) {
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
