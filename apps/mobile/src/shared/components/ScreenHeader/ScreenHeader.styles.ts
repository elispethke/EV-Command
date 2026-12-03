import { StyleSheet } from 'react-native';
import { sizes, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: sizes.screenPadding, paddingVertical: spacing.md, minHeight: 52 },
  side: { width: 32 },
  sideRight: { alignItems: 'flex-end' },
  title: { flex: 1 },
  titleCenter: { textAlign: 'center' },
});
