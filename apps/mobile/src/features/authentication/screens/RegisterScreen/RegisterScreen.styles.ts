import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  terms: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  termsLabel: { flex: 1 },
  check: {
    width: 24,
    height: 24,
    borderRadius: radius.sm / 2,
    borderWidth: 1.5,
    borderColor: colors.fieldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  link: { textDecorationLine: 'underline', color: colors.textPrimary },
  switchRow: { flexDirection: 'row', justifyContent: 'center' },
});
