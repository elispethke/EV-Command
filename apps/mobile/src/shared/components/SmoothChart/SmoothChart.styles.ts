import { StyleSheet } from 'react-native';
import { colors, typography } from '@/shared/theme';

export const styles = StyleSheet.create({
  readout: {
    ...typography.callout,
    position: 'absolute',
    top: -2,
    right: 0,
    color: colors.textPrimary,
    padding: 0,
    fontVariant: ['tabular-nums'],
    textAlign: 'right',
  },
});
