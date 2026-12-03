export type StatusRecarga = 'charging' | 'paused' | 'completed';

export interface ItemHistoricoRecarga {
  id: string;
  date: string;
  energyKwh: number;
  cost: number;
}
