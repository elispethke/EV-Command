import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme';

export const styles = StyleSheet.create({
  box: { width: 60, height: 60, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', width: 22, height: 22, borderRadius: 11, backgroundColor: colors.navigation },
  dot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.navigation, borderWidth: 3, borderColor: colors.textPrimary },
});
