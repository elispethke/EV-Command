import { LatLng } from '@/shared/utils/geografia';

export interface MarcadorEstacaoProps {
  coordinate: LatLng;
  available: boolean;
  selected: boolean;
  onPress: () => void;
  label: string;
}
