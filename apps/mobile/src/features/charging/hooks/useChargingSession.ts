import { useGoBack } from '@/shared/hooks';
import { useChargingStore } from '@/features/charging/store/chargingStore';
import { chargePowerKw, estimateRemainingMinutes, formatDuration, rangeKm } from '@/features/charging/utils/charging';
import { useChargingSimulation } from './useChargingSimulation';

// Estado da sessão de recarga já pronto para a tela: os valores derivados saem de funções puras,
// não ficam guardados em estado, então não há como ficarem fora de sincronia.
export function useChargingSession() {
  const goBack = useGoBack();
  const { socPct, startSocPct, targetPct, status, toggle } = useChargingStore();
  useChargingSimulation();

  const powerKw = chargePowerKw(socPct);
  const remaining = formatDuration(estimateRemainingMinutes(socPct, targetPct, powerKw));
  const completed = status === 'completed';

  return { goBack, socPct, targetPct, status, toggle, powerKw, remaining, completed, rangeAddedKm: rangeKm(socPct - startSocPct) };
}
