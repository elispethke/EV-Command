import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import Animated, { SharedValue, useAnimatedProps } from 'react-native-reanimated';
import { colors, typography } from '../../theme';

// Cast local e documentado: TextInput aceita `text` como prop nativa (usada pelo Reanimated
// para atualizar o texto direto na UI thread), mas os tipos do RN não declaram essa prop.
type NativeTextProps = TextInputProps & { text?: string };
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput as React.ComponentType<NativeTextProps>);

interface AnimatedPercentProps {
  value: SharedValue<number>;
  initial: number;
}

// Número que "rola" de 18% → 19% → 20% sem re-renderizar o React a cada frame.
export function AnimatedPercent({ value, initial }: AnimatedPercentProps) {
  const animatedProps = useAnimatedProps(() => ({ text: `${Math.round(value.value)}%` }));
  return (
    <AnimatedTextInput
      editable={false}
      pointerEvents="none"
      defaultValue={`${Math.round(initial)}%`}
      animatedProps={animatedProps}
      style={styles.text}
      accessibilityRole="text"
    />
  );
}

const styles = StyleSheet.create({
  text: { ...typography.display, color: colors.textPrimary, padding: 0, textAlign: 'center', fontVariant: ['tabular-nums'], minWidth: 120 },
});
