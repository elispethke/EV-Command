import { requisicaoSimulada } from '@/infrastructure/api';
import { stations } from '@/features/stations/data/estacoes';
import { EstacaoComDistancia } from '@/features/stations/types/estacoes.tipos';
import { comDistancia } from '@/features/stations/utils/filtrosEstacoes';

export const chavesEstacoes = { all: ['stations'] as const };

// Hoje lê os dados simulados; com uma API real, só o corpo desta função muda.
export const buscarEstacoes = (): Promise<EstacaoComDistancia[]> => requisicaoSimulada(() => stations.map(comDistancia));
