import { StyleSheet } from 'react-native';
import { colors, radius } from '@/shared/theme';
import { PAD, THUMB_H, THUMB_W } from './DeslizeParaEntrar.constantes';

export const styles = StyleSheet.create({
  track: {
    height: THUMB_H + PAD * 2,
    borderRadius: radius.full,
    backgroundColor: colors.fieldBg,
    borderWidth: 1,
    borderColor: colors.fieldBorder,
    justifyContent: 'center',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: colors.primarySoft, borderRadius: radius.full },
  labelBox: {
    position: 'absolute',
    left: THUMB_W + PAD * 3,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  label: { fontSize: 17, fontWeight: '600', letterSpacing: 2, color: colors.textPrimary },
  thumb: {
    position: 'absolute',
    left: PAD,
    width: THUMB_W,
    height: THUMB_H,
    borderRadius: radius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.black,
  },
  thumbImg: { width: '100%', height: '100%' },
});
