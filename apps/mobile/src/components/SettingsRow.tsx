import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, iconSize, spacing } from '../theme';
import { AppText } from './AppText';

interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  detail?: string;
  destructive?: boolean;
  last?: boolean;
}

export function SettingsRow({ icon, label, onPress, detail, destructive, last }: SettingsRowProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.row, !last && styles.divider, pressed && { opacity: 0.7 }]}>
      <View style={styles.icon}>{icon}</View>
      <AppText variant="body" color={destructive ? 'primary' : 'textPrimary'} style={{ flex: 1 }}>{label}</AppText>
      {detail ? <AppText variant="callout" color="textSecondary">{detail}</AppText> : null}
      {!destructive && <ChevronRight size={iconSize.md} color={colors.textSecondary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md + 2 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  icon: { width: 28, alignItems: 'center' },
});
