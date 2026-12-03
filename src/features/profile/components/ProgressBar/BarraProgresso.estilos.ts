import { StyleSheet } from 'react-native';
import { colors, radius } from '@/shared/theme';

export const styles = StyleSheet.create({
  track: { height: 6, borderRadius: radius.full, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.full },
});
