import { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MapView from 'react-native-maps';
import { TabScreenNavigation } from '@/shared/types';
import { PowerFilter, StationWithDistance } from '@/features/stations/types/stations.types';
import { matchesFilter } from '@/features/stations/utils/stationFilters';
import { useStationsQuery } from './useStationsQuery';

// Busca, filtro por potência e seleção sincronizando mapa e lista.
export function useStations() {
  const navigation = useNavigation<TabScreenNavigation>();
  const { data: stations = [], isLoading, isError, refetch } = useStationsQuery();
  const mapRef = useRef<MapView>(null);
  const listRef = useRef<FlatList<StationWithDistance>>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PowerFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>('s1');

  const visible = useMemo(
    () =>
      stations
        .filter(s => matchesFilter(s, filter) && s.name.toLowerCase().includes(query.trim().toLowerCase()))
        .sort((a, b) => a.km - b.km),
    [stations, filter, query],
  );

  // Seleciona: a câmera do mapa voa até a estação e a lista rola até a linha correspondente.
  const select = useCallback(
    (id: string) => {
      setSelectedId(id);
      const s = stations.find(x => x.id === id);
      if (s)
        mapRef.current?.animateToRegion(
          { latitude: s.latitude - 0.004, longitude: s.longitude, latitudeDelta: 0.025, longitudeDelta: 0.025 },
          600,
        );
      const i = visible.findIndex(x => x.id === id);
      if (i >= 0) listRef.current?.scrollToIndex({ index: i, animated: true, viewPosition: 0 });
    },
    [stations, visible],
  );
  const goRoute = useCallback(() => navigation.navigate('Route'), [navigation]);

  return { mapRef, listRef, query, setQuery, filter, setFilter, selectedId, visible, select, goRoute, isLoading, isError, refetch };
}
