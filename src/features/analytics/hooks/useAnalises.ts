import { useState } from 'react';
import { colors } from '@/shared/theme';
import { METRICS } from '@/features/analytics/constants/analises';
import { DadosAnalises } from '@/features/analytics/services/servicoAnalises';
import { Metrica, Periodo } from '@/features/analytics/types/analises.tipos';
import { useConsultaAnalises } from './useConsultaAnalises';

export interface VisaoAnalises extends DadosAnalises {
  currentEff: number;
  previousEff: number;
  color: string;
  prefix: string;
}

// Filtros (período × métrica) e tudo que deriva deles. O gráfico, o número grande e a comparação
// saem da mesma resposta, então ficam sempre consistentes entre si.
export function useAnalises() {
  const [period, setPeriod] = useState<Periodo>('month');
  const [metric, setMetric] = useState<Metrica>('efficiency');
  const { data, isLoading, isError, refetch } = useConsultaAnalises(metric, period);

  // Enquanto a nova resposta não chega, `data` ainda é a anterior: rótulos e cores seguem os dados exibidos.
  const view: VisaoAnalises | null = data
    ? {
        ...data,
        currentEff: data.efficiency.average,
        previousEff: data.efficiency.average / (1 + data.efficiency.changePct / 100),
        color: METRICS.find(m => m.value === data.metric)?.color ?? colors.primary,
        prefix: data.metric === 'cost' ? '€' : '',
      }
    : null;

  return { period, setPeriod, metric, setMetric, view, isLoading, isError, refetch };
}
