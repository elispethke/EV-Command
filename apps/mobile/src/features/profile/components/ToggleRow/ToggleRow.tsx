import React from 'react';
import { Switch, View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { colors } from '@/shared/theme';
import { ToggleRowProps } from './ToggleRow.types';
import { styles } from './ToggleRow.styles';

export function ToggleRow({ label, hint, value, onChange, last }: ToggleRowProps) {
  return (
    <View style={[styles.row, !last && styles.divider]}>
      <View style={styles.text}>
        <AppText variant="body">{label}</AppText>
        {hint ? (
          <AppText variant="caption" color="textSecondary">
            {hint}
          </AppText>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ true: colors.energy, false: colors.border }}
        thumbColor={colors.textPrimary}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
}
