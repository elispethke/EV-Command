import React from 'react';
import { AppText } from './AppText';

interface TrendBadgeProps {
  pct: number; // variação em %, com sinal
  goodWhenDown?: boolean; // consumo/custo: cair é bom
  suffix?: string;
}

// A seta mostra a direção do dado; a cor mostra se a variação é boa (verde) ou ruim (vermelho).
// Nunca assumimos "boa notícia": o sinal vem do dado.
export function TrendBadge({ pct, goodWhenDown = false, suffix = '' }: TrendBadgeProps) {
  if (pct === 0) return <AppText variant="caption" color="textSecondary">→ 0%{suffix}</AppText>;
  const down = pct < 0;
  const good = goodWhenDown ? down : !down;
  return (
    <AppText variant="caption" color={good ? 'energy' : 'primary'}>
      {down ? '↓' : '↑'} {Math.abs(pct)}%{suffix}
    </AppText>
  );
}
