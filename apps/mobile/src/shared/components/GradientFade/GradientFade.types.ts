import { StyleProp, ViewStyle } from 'react-native';

export interface GradientFadeProps {
  color: string; // cor sólida do fundo para onde a imagem "derrete"
  strength?: number; // 0..1: opacidade no meio do degradê (maior = transição mais suave)
  direction?: 'down' | 'up'; // down: transparente → cor (fade na base); up: cor → transparente (topo)
  style?: StyleProp<ViewStyle>;
}
