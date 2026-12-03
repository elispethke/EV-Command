import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  btn: {
    height: sizes.buttonHeight + 2,
    borderRadius: radius.md,
    backgroundColor: colors.fieldBg,
    borderWidth: 1,
    borderColor: colors.fieldBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  pressed: { opacity: 0.8 },
  inactive: { opacity: 0.6 },
});
