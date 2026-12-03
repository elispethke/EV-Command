import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  word: { fontSize: 17, lineHeight: 24, fontWeight: '700', fontStyle: 'italic', letterSpacing: 2.5, color: colors.textPrimary },
  wordLg: { fontSize: 32, lineHeight: 42, letterSpacing: 4 },
});
