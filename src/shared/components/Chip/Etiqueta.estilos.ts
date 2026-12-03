import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  chip: {
    height: sizes.chipHeight,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
});
