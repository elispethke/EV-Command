import { ChartColumn, House, MapPin, Route as RouteIcon, User } from 'lucide-react-native';
import { TabMeta, TabRouteName } from './TabBar.types';

export const TABS: Record<TabRouteName, TabMeta> = {
  Home: { label: 'Home', Icon: House },
  Stations: { label: 'Stations', Icon: MapPin },
  Route: { label: 'Route', Icon: RouteIcon },
  Analytics: { label: 'Analytics', Icon: ChartColumn },
  Profile: { label: 'Profile', Icon: User },
};
