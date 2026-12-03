import React from 'react';

export interface CabecalhoTelaProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  align?: 'left' | 'center';
}
