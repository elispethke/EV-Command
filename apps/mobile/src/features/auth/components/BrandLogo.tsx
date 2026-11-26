import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Zap } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { colors, spacing } from '../../../theme';

export function BrandLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg';
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="EV Command">
      <Zap size={big ? 40 : 26} color={colors.primary} fill={colors.primary} />
      <AppText style={[styles.word, big && styles.wordLg]}>EV COMMAND</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  word: { fontSize: 17, lineHeight: 24, fontWeight: '700', fontStyle: 'italic', letterSpacing: 2.5, color: colors.textPrimary },
  wordLg: { fontSize: 32, lineHeight: 42, letterSpacing: 4 },
});
