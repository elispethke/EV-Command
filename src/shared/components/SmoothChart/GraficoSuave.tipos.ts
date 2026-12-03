import { TextInputProps } from 'react-native';

export type NativeTextProps = TextInputProps & { text?: string };

export interface GraficoSuaveProps {
  values: number[];
  labels?: string[];
  height?: number;
  color?: string;
  compact?: boolean; // versão pequena (sparkline): sem eixos nem gesto
  unit?: string;
  decimals?: number;
}
