import React from 'react';

export interface EtiquetaProps {
  label: string;
  active: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
}
