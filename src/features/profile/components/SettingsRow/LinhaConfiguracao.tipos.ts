import React from 'react';

export interface LinhaConfiguracaoProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  detail?: string;
  destructive?: boolean;
  last?: boolean;
}
