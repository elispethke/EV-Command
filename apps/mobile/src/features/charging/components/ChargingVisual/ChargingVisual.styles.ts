import { StyleSheet } from 'react-native';
import { spacing } from '@/shared/theme';
import { RING, WIDTH } from './ChargingVisual.constants';

export const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  ring: { width: WIDTH, height: RING },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
  beam: { marginTop: -14 },
});
