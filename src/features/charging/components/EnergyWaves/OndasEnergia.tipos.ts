import { SharedValue } from 'react-native-reanimated';

export interface LayerSpec {
  amp: number;
  wavelength: number;
  duration: number;
  direction: 1 | -1;
  opacity: number;
}

export interface WaveLayerProps extends LayerSpec {
  cx: number;
  cy: number;
  radius: number;
  level: SharedValue<number>; // 0..100, vem do percentual (também animado)
  active: boolean;
  fill: string;
}

export interface OndasEnergiaProps {
  cx: number;
  cy: number;
  radius: number;
  level: SharedValue<number>;
  active: boolean;
  fill: string;
}
