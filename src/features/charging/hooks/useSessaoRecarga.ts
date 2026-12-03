import { useVoltar } from '@/shared/hooks';
import { useArmazenamentoRecarga } from '@/features/charging/store/armazenamentoRecarga';
import { potenciaRecargaKw, estimarMinutosRestantes, formatarDuracao, autonomiaKm } from '@/features/charging/utils/recarga';
import { useSimulacaoRecarga } from './useSimulacaoRecarga';

// Estado da sessão de recarga já pronto para a tela: os valores derivados saem de funções puras,
// não ficam guardados em estado, então não há como ficarem fora de sincronia.
export function useSessaoRecarga() {
  const goBack = useVoltar();
  const { socPct, startSocPct, targetPct, status, toggle } = useArmazenamentoRecarga();
  useSimulacaoRecarga();

  const powerKw = potenciaRecargaKw(socPct);
  const remaining = formatarDuracao(estimarMinutosRestantes(socPct, targetPct, powerKw));
  const completed = status === 'completed';

  return { goBack, socPct, targetPct, status, toggle, powerKw, remaining, completed, rangeAddedKm: autonomiaKm(socPct - startSocPct) };
}
