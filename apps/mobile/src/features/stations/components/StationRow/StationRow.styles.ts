import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme';
import { ROW_H } from '@/features/stations/constants/stations';

export const styles = StyleSheet.create({
  row: {
    height: ROW_H,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
  },
  rowSelected: { backgroundColor: colors.surface },
  thumb: { width: 52, height: 52, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  thumbAvailable: { backgroundColor: colors.energySoft },
  thumbBusy: { backgroundColor: colors.warningSoft },
  info: { flex: 1, gap: 2 },
  go: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navigation, alignItems: 'center', justifyContent: 'center' },
});
