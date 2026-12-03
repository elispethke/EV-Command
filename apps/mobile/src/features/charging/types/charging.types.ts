export type ChargingStatus = 'charging' | 'paused' | 'completed';

export interface ChargingHistoryItem {
  id: string;
  date: string;
  energyKwh: number;
  cost: number;
}
