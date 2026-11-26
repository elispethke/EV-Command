import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { colors, spacing } from '../theme';
import { AppText } from './AppText';

interface ToggleRowProps { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void; last?: boolean }

export function ToggleRow({ label, hint, value, onChange, last }: ToggleRowProps) {
  return (
    <View style={[styles.row, !last && styles.divider]}>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="body">{label}</AppText>
        {hint ? <AppText variant="caption" color="textSecondary">{hint}</AppText> : null}
      </View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label} trackColor={{ true: colors.energy, false: colors.border }} thumbColor={colors.textPrimary} ios_backgroundColor={colors.border} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
});
