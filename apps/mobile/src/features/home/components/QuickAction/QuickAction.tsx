import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { QuickActionProps } from './QuickAction.types';
import { styles } from './QuickAction.styles';

export function QuickAction({ icon, label, onPress, active }: QuickActionProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={active === undefined ? 'button' : 'switch'}
      accessibilityState={active === undefined ? undefined : { checked: active }}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.action, active && styles.actionActive, pressed && styles.pressed]}
    >
      {icon}
      <AppText variant="caption" color={active ? 'textPrimary' : 'textSecondary'}>
        {label}
      </AppText>
    </Pressable>
  );
}
