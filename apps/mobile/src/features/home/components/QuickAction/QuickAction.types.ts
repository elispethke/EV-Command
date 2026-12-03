import React from 'react';

export interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean; // definido = botão alternável (switch); indefinido = botão comum
}
