import React from 'react';

export interface AcaoRapidaProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean; // definido = botão alternável (switch); indefinido = botão comum
}
