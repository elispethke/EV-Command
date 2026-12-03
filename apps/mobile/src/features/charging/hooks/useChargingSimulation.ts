import { useEffect } from 'react';
import { useChargingStore } from '@/features/charging/store/chargingStore';

// Simulação acelerada (1% a cada `intervalMs`) para demonstrar a UI.
// Cleanup obrigatório: sem clearInterval o timer continuaria após sair da tela (vazamento).
export function useChargingSimulation(intervalMs = 3000) {
  const status = useChargingStore((s) => s.status);
  const tick = useChargingStore((s) => s.tick);

  useEffect(() => {
    if (status !== 'charging') return undefined;
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [status, tick, intervalMs]);
}
