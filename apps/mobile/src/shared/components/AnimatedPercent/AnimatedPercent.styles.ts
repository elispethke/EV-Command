import { StyleSheet } from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  text: { ...typography.display, color: colors.textPrimary, padding: 0, textAlign: 'center', fontVariant: ['tabular-nums'], minWidth: 120 },
  left: { textAlign: 'left', minWidth: 0 },
});
