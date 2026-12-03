import React from 'react';
import { Texto } from '@/shared/components/AppText';
import { IndicadorTendenciaProps } from './IndicadorTendencia.tipos';

// A seta mostra a direção do dado; a cor mostra se a variação é boa (verde) ou ruim (vermelho).
// Nunca assumimos "boa notícia": o sinal vem do dado.
export function IndicadorTendencia({ pct, goodWhenDown = false, suffix = '' }: IndicadorTendenciaProps) {
  if (pct === 0)
    return (
      <Texto variant="caption" color="textSecondary">
        → 0%{suffix}
      </Texto>
    );
  const down = pct < 0;
  const good = goodWhenDown ? down : !down;
  return (
    <Texto variant="caption" color={good ? 'energy' : 'primary'}>
      {down ? '↓' : '↑'} {Math.abs(pct)}%{suffix}
    </Texto>
  );
}
