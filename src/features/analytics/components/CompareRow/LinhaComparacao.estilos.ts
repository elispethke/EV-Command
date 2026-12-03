import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  thin: { height: 3, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' },
  thinFill: { height: '100%', borderRadius: 2 },
});
