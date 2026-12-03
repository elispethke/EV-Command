import React from 'react';
import { Text } from 'react-native';
import { colors, typography } from '@/shared/theme';
import { AppTextProps } from './AppText.types';

// Todo texto passa por aqui: a hierarquia tipográfica fica centralizada
// e as telas não repetem fontSize/lineHeight.
export function AppText({ variant = 'body', color = 'textPrimary', style, ...rest }: AppTextProps) {
  return <Text {...rest} style={[typography[variant], { color: colors[color] }, style]} />;
}
