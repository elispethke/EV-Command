import React from 'react';

export interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  detail?: string;
  destructive?: boolean;
  last?: boolean;
}
