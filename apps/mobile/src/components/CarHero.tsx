import React from 'react';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../theme';

interface CarHeroProps {
  width?: number;
  glow?: 'primary' | 'energy';
}

// Silhueta vetorial própria (sem foto de terceiros nem marca). O brilho lateral
// reproduz o clima da referência. Será trocada por render/foto quando houver asset.
export function CarHero({ width = 200, glow = 'primary' }: CarHeroProps) {
  const glowColor = glow === 'primary' ? colors.primary : colors.energy;
  return (
    <Svg width={width} height={width * 0.45} viewBox="0 0 240 108">
      <Defs>
        <RadialGradient id="glow" cx="0.85" cy="0.5" r="0.6">
          <Stop offset="0" stopColor={glowColor} stopOpacity="0.55" />
          <Stop offset="1" stopColor={glowColor} stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.carBodyTop} />
          <Stop offset="0.55" stopColor={colors.carBodyMid} />
          <Stop offset="1" stopColor={colors.carBodyBottom} />
        </LinearGradient>
      </Defs>
      <Ellipse cx="190" cy="60" rx="70" ry="48" fill="url(#glow)" />
      <Ellipse cx="120" cy="96" rx="104" ry="7" fill={colors.shadow} opacity="0.5" />
      <G>
        <Path d="M12 78 C12 66 24 60 44 56 L82 36 C96 29 118 26 140 28 C164 30 184 42 200 54 C216 58 228 64 228 76 L228 84 L12 84 Z" fill="url(#body)" />
        <Path d="M88 40 C102 33 124 31 140 33 C158 35 172 44 184 53 L92 53 Z" fill={colors.carGlass} opacity="0.92" />
        <Path d="M12 78 L228 78" stroke={colors.background} strokeWidth="1.5" opacity="0.5" />
        <Ellipse cx="62" cy="84" rx="19" ry="19" fill={colors.carTire} />
        <Ellipse cx="62" cy="84" rx="10" ry="10" fill={colors.carHub} />
        <Ellipse cx="180" cy="84" rx="19" ry="19" fill={colors.carTire} />
        <Ellipse cx="180" cy="84" rx="10" ry="10" fill={colors.carHub} />
        <Path d="M222 68 L228 70 L228 76 L220 75 Z" fill={glowColor} opacity="0.95" />
      </G>
    </Svg>
  );
}
