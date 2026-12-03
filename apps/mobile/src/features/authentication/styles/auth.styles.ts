import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme';

// Estilos comuns às telas de autenticação (blocos de título, campos e ações).
export const authStyles = StyleSheet.create({
  heading: { gap: spacing.sm },
  fields: { gap: spacing.md },
  actions: { gap: spacing.lg },
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', color: colors.textPrimary, letterSpacing: -0.5 },
  error: { color: colors.error },
  success: { color: colors.success },
  link: { fontWeight: '600' },
});
