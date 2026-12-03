import { StyleSheet } from 'react-native';
import { spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  card: { paddingVertical: spacing.xs },
  item: { paddingVertical: spacing.md, gap: spacing.sm },
  question: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  questionText: { flex: 1 },
});
