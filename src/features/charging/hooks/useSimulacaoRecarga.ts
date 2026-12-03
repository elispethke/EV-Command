import { useEffect } from 'react';
import { useArmazenamentoRecarga } from '@/features/charging/store/armazenamentoRecarga';

// Simulação acelerada (1% a cada `intervalMs`) para demonstrar a UI.
// Cleanup obrigatório: sem clearInterval o timer continuaria após sair da tela (vazamento).
export function useSimulacaoRecarga(intervalMs = 3000) {
  const status = useArmazenamentoRecarga(s => s.status);
  const tick = useArmazenamentoRecarga(s => s.tick);

  useEffect(() => {
    if (status !== 'charging') return undefined;
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [status, tick, intervalMs]);
}
