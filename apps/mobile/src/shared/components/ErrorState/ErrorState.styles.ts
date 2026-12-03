import { StyleSheet } from 'react-native';
import { spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xxl },
  text: { textAlign: 'center' },
  action: { alignSelf: 'stretch', marginTop: spacing.sm },
});
