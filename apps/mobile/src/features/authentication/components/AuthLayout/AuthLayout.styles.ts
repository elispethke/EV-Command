import { StyleSheet } from 'react-native';
import { colors, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.black },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: sizes.screenPadding * 1.5, paddingBottom: spacing.xxxl, gap: spacing.lg },
  back: { marginTop: spacing.sm, width: 32 },
  logo: { marginTop: spacing.lg, marginBottom: spacing.xxxl * 3.2 },
});
