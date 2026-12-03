import React from 'react';
import { Text } from 'react-native';
import { colors, typography } from '@/shared/theme';
import { TextoProps } from './Texto.tipos';

// Todo texto passa por aqui: a hierarquia tipográfica fica centralizada
// e as telas não repetem fontSize/lineHeight.
export function Texto({ variant = 'body', color = 'textPrimary', style, ...rest }: TextoProps) {
  return <Text {...rest} style={[typography[variant], { color: colors[color] }, style]} />;
}
