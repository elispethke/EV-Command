import { StyleSheet } from 'react-native';
import { colors, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  safe: { flex: 1, justifyContent: 'space-between' },
  brand: { alignItems: 'center', gap: spacing.lg, marginTop: spacing.xxxl * 2 },
  tagline: { textAlign: 'center', letterSpacing: 5, lineHeight: 22, color: colors.textSecondary },
  bottom: { height: 120, justifyContent: 'center', paddingHorizontal: sizes.screenPadding },
});
