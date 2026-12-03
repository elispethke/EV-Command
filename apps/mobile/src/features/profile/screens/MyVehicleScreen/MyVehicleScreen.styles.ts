import { StyleSheet } from 'react-native';
import { radius, spacing } from '@/shared/theme';

export const styles = StyleSheet.create({
  photo: { width: '100%', height: 200, borderRadius: radius.xl },
  card: { gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.sm },
});
