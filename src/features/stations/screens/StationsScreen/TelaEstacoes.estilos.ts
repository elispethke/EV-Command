import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  top: { position: 'absolute', top: 0, left: 0, right: 0, gap: spacing.sm, paddingHorizontal: sizes.screenPadding, paddingTop: spacing.sm },
  search: {
    height: sizes.inputHeight + 4,
    borderRadius: radius.xl,
    backgroundColor: colors.panelSearch,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, padding: 0 },
  chips: { flexDirection: 'row', gap: spacing.sm },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: spacing.sm,
  },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.sm },
  sheetTitle: { paddingHorizontal: sizes.screenPadding, paddingBottom: spacing.xs },
  listContent: { paddingBottom: spacing.xl },
  empty: { textAlign: 'center', padding: spacing.xxl },
});
