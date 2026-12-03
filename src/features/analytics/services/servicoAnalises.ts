import { requisicaoSimulada } from '@/infrastructure/api';
import { PERIOD_STATS, obterSerie } from '@/features/analytics/data/dadosAnalises';
import { Metrica, Periodo, EstatisticasPeriodo, Serie } from '@/features/analytics/types/analises.tipos';

export interface DadosAnalises {
  metric: Metrica;
  period: Periodo;
  series: Serie;
  efficiency: Serie; // base da comparação "este período × anterior"
  stats: EstatisticasPeriodo;
}

export const chavesAnalises = { detail: (metric: Metrica, period: Periodo) => ['analytics', metric, period] as const };

// Hoje lê os dados simulados; com uma API real, só o corpo desta função muda.
export const buscarAnalises = (metric: Metrica, period: Periodo): Promise<DadosAnalises> =>
  requisicaoSimulada(() => ({
    metric,
    period,
    series: obterSerie(metric, period),
    efficiency: obterSerie('efficiency', period),
    stats: PERIOD_STATS[period],
  }));
