import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { TabScreenNavigation } from '@/shared/types';

// Atalhos da Home: três chaves locais (travar, climatizar, desembaçar) e a navegação para a recarga.
export function useVehicleControls() {
  const navigation = useNavigation<TabScreenNavigation>();
  const [locked, setLocked] = useState(true);
  const [defrost, setDefrost] = useState(false);
  const [climateOn, setClimateOn] = useState(false);

  const toggleLock = useCallback(() => setLocked((v) => !v), []);
  const toggleDefrost = useCallback(() => setDefrost((v) => !v), []);
  const toggleClimate = useCallback(() => setClimateOn((v) => !v), []);
  const goCharging = useCallback(() => navigation.navigate('ChargingSession'), [navigation]);
  const goAnalytics = useCallback(() => navigation.navigate('Analytics'), [navigation]);

  return { locked, defrost, climateOn, toggleLock, toggleDefrost, toggleClimate, goCharging, goAnalytics };
}
