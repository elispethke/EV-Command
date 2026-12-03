import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  box: {
    height: sizes.inputHeight + 10,
    borderRadius: radius.md,
    backgroundColor: colors.fieldBg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  invalid: { borderColor: colors.error },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, padding: 0 },
  error: { color: colors.error, marginLeft: spacing.xs },
});
