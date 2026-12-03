import { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MapView from 'react-native-maps';
import { NavegacaoTelaAba } from '@/shared/types';
import { FiltroPotencia, EstacaoComDistancia } from '@/features/stations/types/estacoes.tipos';
import { correspondeAoFiltro } from '@/features/stations/utils/filtrosEstacoes';
import { useConsultaEstacoes } from './useConsultaEstacoes';

// Busca, filtro por potência e seleção sincronizando mapa e lista.
export function useEstacoes() {
  const navigation = useNavigation<NavegacaoTelaAba>();
  const { data: stations = [], isLoading, isError, refetch } = useConsultaEstacoes();
  const mapRef = useRef<MapView>(null);
  const listRef = useRef<FlatList<EstacaoComDistancia>>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FiltroPotencia>('all');
  const [selectedId, setSelectedId] = useState<string | null>('s1');

  const visible = useMemo(
    () =>
      stations
        .filter(s => correspondeAoFiltro(s, filter) && s.name.toLowerCase().includes(query.trim().toLowerCase()))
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
