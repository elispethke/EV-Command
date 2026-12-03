import { StyleSheet } from 'react-native';
import { colors, radius, sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: spacing.xxl },
  hero: { overflow: 'hidden' },
  brand: { letterSpacing: 2 },
  greetingLabel: { letterSpacing: 1 },
  header: {
    position: 'absolute',
    left: sizes.screenPadding,
    right: sizes.screenPadding,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bell: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.scrim, alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary },
  greeting: { position: 'absolute', left: sizes.screenPadding, bottom: spacing.lg, gap: spacing.xs },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.energy },
  section: { marginHorizontal: sizes.screenPadding, marginTop: spacing.lg },
  batteryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  rangeBox: { alignItems: 'flex-end' },
  range: { fontSize: 28, lineHeight: 34, fontWeight: '700', color: colors.textPrimary },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.surface, marginTop: spacing.md, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3, backgroundColor: colors.energy },
  actions: { flexDirection: 'row', gap: spacing.sm },
  cons: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.sm },
  consHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  consRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
