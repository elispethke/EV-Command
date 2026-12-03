import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme';

export const styles = StyleSheet.create({
  metric: { flex: 1, alignItems: 'center', gap: 2 },
  value: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: colors.textPrimary },
  label: { textAlign: 'center' },
});
