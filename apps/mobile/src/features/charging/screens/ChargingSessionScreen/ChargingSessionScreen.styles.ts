import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', gap: spacing.sm },
  stopIcon: { width: 16, height: 16, borderRadius: 3, backgroundColor: colors.primary },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  historyText: { flex: 1 },
});
