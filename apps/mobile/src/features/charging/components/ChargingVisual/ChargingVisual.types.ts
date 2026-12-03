import { ChargingStatus } from '@/features/charging/types/charging.types';

export interface ChargingVisualProps {
  pct: number;
  status: ChargingStatus;
}
