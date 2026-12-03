import React from 'react';

export interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  align?: 'left' | 'center';
}
