import React from 'react';
import { Pressable, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText';
import { colors, iconSize } from '@/shared/theme';
import { SettingsRowProps } from './SettingsRow.types';
import { styles } from './SettingsRow.styles';

export function SettingsRow({ icon, label, onPress, detail, destructive, last }: SettingsRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, !last && styles.divider, pressed && styles.pressed]}
    >
      <View style={styles.icon}>{icon}</View>
      <AppText variant="body" color={destructive ? 'primary' : 'textPrimary'} style={styles.label}>
        {label}
      </AppText>
      {detail ? (
        <AppText variant="callout" color="textSecondary">
          {detail}
        </AppText>
      ) : null}
      {!destructive && <ChevronRight size={iconSize.md} color={colors.textSecondary} />}
    </Pressable>
  );
}
