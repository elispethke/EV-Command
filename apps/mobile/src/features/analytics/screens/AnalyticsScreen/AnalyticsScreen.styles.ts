import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', gap: spacing.lg },
  tab: { paddingBottom: spacing.xs, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: colors.primary },
  hero: { gap: spacing.xs },
  heroRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  big: { fontSize: 44, lineHeight: 48, fontWeight: '700', letterSpacing: -1, color: colors.textPrimary, fontVariant: ['tabular-nums'] },
  hint: { textAlign: 'center' },
  details: { gap: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: radius.xl, padding: spacing.lg, gap: spacing.md },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  thin: { height: 3, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' },
  thinFill: { height: '100%', borderRadius: 2 },
  breakdownRow: { gap: spacing.xs },
  indicators: { flexDirection: 'row', gap: spacing.sm },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hair: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
});
