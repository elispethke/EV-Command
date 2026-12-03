import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  top: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: sizes.screenPadding, paddingTop: spacing.sm },
  fieldsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.panel,
    borderRadius: radius.xl,
    padding: spacing.md,
  },
  fields: { flex: 1, gap: spacing.sm },
  field: {
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  origin: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.textPrimary, borderWidth: 4, borderColor: colors.navigation },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: sizes.screenPadding,
    gap: spacing.lg,
  },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border },
  metrics: { flexDirection: 'row' },
  stopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  stopIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.energySoft, alignItems: 'center', justifyContent: 'center' },
  stopInfo: { flex: 1 },
});
