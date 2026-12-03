import { StationWithDistance } from '@/features/stations/types/stations.types';

export interface StationRowProps {
  station: StationWithDistance;
  selected: boolean;
  onPress: (id: string) => void;
  onNavigate: () => void;
}
