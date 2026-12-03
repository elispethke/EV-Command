import { LatLng } from '@/shared/utils/geo';

export interface StationMarkerProps {
  coordinate: LatLng;
  available: boolean;
  selected: boolean;
  onPress: () => void;
  label: string;
}
