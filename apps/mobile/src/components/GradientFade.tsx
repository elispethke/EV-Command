import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface GradientFadeProps {
  color: string; // cor sólida do fundo para onde a imagem "derrete"
  strength?: number; // 0..1: opacidade no meio do degradê (maior = transição mais suave)
  direction?: 'down' | 'up'; // down: transparente → cor (fade na base); up: cor → transparente (topo)
  style?: StyleProp<ViewStyle>;
}

// Degradê em SVG (sem dependência nativa extra): funde a foto do carro ao fundo grafite.
export function GradientFade({ color, direction = 'down', strength = 0.5, style }: GradientFadeProps) {
  const id = `fade-${direction}`;
  const [from, to] = direction === 'down' ? [0, 1] : [1, 0];
  return (
    <Svg style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={from} />
          <Stop offset="0.55" stopColor={color} stopOpacity={strength} />
          <Stop offset="1" stopColor={color} stopOpacity={to} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}
