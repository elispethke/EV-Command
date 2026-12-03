import { StyleSheet } from 'react-native';
import { colors, sizes, spacing } from '@/shared/theme';

// Casca comum das telas rolláveis: fundo grafite e respiro padrão do conteúdo.
export const screenStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: sizes.screenPadding, gap: spacing.lg, paddingBottom: spacing.xxxl },
});
