import React from 'react';
import { Text, TextProps } from 'react-native';
import { colors, ColorToken, typography, TypographyVariant } from '../theme';

interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
}

// Todo texto passa por aqui: a hierarquia tipográfica fica centralizada
// e as telas não repetem fontSize/lineHeight.
export function AppText({ variant = 'body', color = 'textPrimary', style, ...rest }: AppTextProps) {
  return <Text {...rest} style={[typography[variant], { color: colors[color] }, style]} />;
}
