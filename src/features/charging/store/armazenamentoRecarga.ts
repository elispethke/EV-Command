import { create } from 'zustand';
import { StatusRecarga } from '@/features/charging/types/recarga.tipos';

interface ChargingState {
  socPct: number;
  startSocPct: number;
  targetPct: number;
  status: StatusRecarga;
  tick: () => void; // avança 1% enquanto estiver carregando
  toggle: () => void; // pausar / retomar
}

// Estado de CLIENTE compartilhado entre Home e Charging (Zustand).
// Dados SIMULADOS: no M5 isso passa a ser alimentado por eventos WebSocket do backend.
export const useArmazenamentoRecarga = create<ChargingState>((set, get) => ({
  socPct: 78,
  startSocPct: 62, // iniciou em 62% e já está em 78% (≈ +66 km de autonomia)
  targetPct: 100,
  status: 'charging',
  tick: () => {
    const { status, socPct, targetPct } = get();
    if (status !== 'charging') return;
    const next = Math.min(targetPct, socPct + 1);
    set({ socPct: next, status: next >= targetPct ? 'completed' : 'charging' });
  },
  toggle: () => {
    const { status, socPct, targetPct } = get();
    if (status === 'completed') return;
    set({ status: status === 'charging' ? 'paused' : socPct >= targetPct ? 'completed' : 'charging' });
  },
}));
