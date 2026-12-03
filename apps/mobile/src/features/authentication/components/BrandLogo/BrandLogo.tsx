import React from 'react';
import { View } from 'react-native';
import { Zap } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { BrandLogoProps } from './BrandLogo.types';
import { styles } from './BrandLogo.styles';

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const big = size === 'lg';
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="EV Command">
      <Zap size={big ? 40 : 26} color={colors.primary} fill={colors.primary} />
      <AppText style={[styles.word, big && styles.wordLg]}>EV COMMAND</AppText>
    </View>
  );
}
