import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  input: {
    height: sizes.inputHeight + 6,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    color: colors.textPrimary,
    paddingHorizontal: spacing.md,
    fontSize: 15,
  },
  invalid: { borderWidth: 1, borderColor: colors.primary },
});
