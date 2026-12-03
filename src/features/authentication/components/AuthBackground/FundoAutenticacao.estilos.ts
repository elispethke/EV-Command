import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme';

export const styles = StyleSheet.create({
  base: { ...StyleSheet.absoluteFill, backgroundColor: colors.black },
  espelho: { position: 'absolute', transform: [{ scaleY: -1 }] },
  photo: { position: 'absolute' },
  glow: { position: 'absolute', alignSelf: 'center', width: 420, height: 260 },
  sweep: { position: 'absolute', top: -40, left: '40%', width: 26, backgroundColor: colors.textPrimary },
});
