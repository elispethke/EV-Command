import { ChartColumn, House, MapPin, Route as RouteIcon, User } from 'lucide-react-native';
import { TabMeta, TabRouteName } from './TabBar.types';

export const TABS: Record<TabRouteName, TabMeta> = {
  Home: { labelKey: 'tabs.home', Icon: House },
  Stations: { labelKey: 'tabs.stations', Icon: MapPin },
  Route: { labelKey: 'tabs.route', Icon: RouteIcon },
  Analytics: { labelKey: 'tabs.analytics', Icon: ChartColumn },
  Profile: { labelKey: 'tabs.profile', Icon: User },
};
