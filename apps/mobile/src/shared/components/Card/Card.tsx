import React from 'react';
import { View, ViewProps } from 'react-native';
import { styles } from './Card.styles';

// Em fundo escuro a hierarquia vem do tom da superfície, sem bordas: visual mais discreto e premium.
export function Card({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[styles.card, style]} />;
}
