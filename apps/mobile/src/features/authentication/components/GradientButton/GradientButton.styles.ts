import { StyleSheet } from 'react-native';
import { radius, sizes } from '@/shared/theme';

export const styles = StyleSheet.create({
  btn: { height: sizes.buttonHeight + 4, borderRadius: radius.md, overflow: 'hidden', justifyContent: 'center' },
  row: { alignItems: 'center', justifyContent: 'center' },
  label: { textAlign: 'center' },
  arrow: { position: 'absolute', right: 18 },
});
