import React from 'react';
import { View } from 'react-native';
import { Zap } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { LogoMarcaProps } from './LogoMarca.tipos';
import { styles } from './LogoMarca.estilos';

export function LogoMarca({ size = 'md' }: LogoMarcaProps) {
  const big = size === 'lg';
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="EV Command">
      <Zap size={big ? 40 : 26} color={colors.primary} fill={colors.primary} />
      <Texto style={[styles.word, big && styles.wordLg]}>EV COMMAND</Texto>
    </View>
  );
}
