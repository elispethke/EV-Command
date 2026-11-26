import React, { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import MapView from 'react-native-maps';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Navigation, Search, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Chip } from '../components/Chip';
import { StationMarker, UserMarker } from '../components/MapMarkers';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { Station, stations, userLocation } from '../data/mock';
import { haversineKm } from '../utils/geo';
import { TabScreenNavigation } from '../navigation/types';

type PowerFilter = 'all' | 'fast' | 'medium';
const matchesFilter = (s: Station, f: PowerFilter) => f === 'all' || (f === 'fast' ? s.powerKw >= 150 : s.powerKw >= 50 && s.powerKw < 150);
const AVG_CITY_KMH = 30;
const ROW_H = 92;

// Distância/ETA derivados das coordenadas (haversine), não números fixos.
const withDistance = (s: Station) => { const km = haversineKm(userLocation, s); return { ...s, km, eta: Math.max(1, Math.round((km / AVG_CITY_KMH) * 60)) }; };
type StationVM = ReturnType<typeof withDistance>;

const StationRow = React.memo(function StationRowItem({ station, selected, onPress, onNavigate }: { station: StationVM; selected: boolean; onPress: (id: string) => void; onNavigate: () => void }) {
  const tint = station.available ? colors.energy : colors.warning;
  return (
    <Pressable onPress={() => onPress(station.id)} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.row, selected && styles.rowSelected]}>
      <View style={[styles.thumb, { backgroundColor: station.available ? colors.energySoft : 'rgba(245,165,36,0.14)' }]}><Zap size={iconSize.lg} color={tint} fill={tint} /></View>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="headline" numberOfLines={1}>{station.name}</AppText>
        <AppText variant="caption" color="textSecondary">{station.km.toFixed(1)} km · {station.eta} min · {station.powerKw} kW</AppText>
        <AppText variant="caption" color={station.available ? 'energy' : 'warning'}>{station.available ? 'Available' : 'Busy'} · €{station.pricePerKwh.toFixed(2)}/kWh</AppText>
      </View>
      {selected && (
        <Pressable onPress={onNavigate} accessibilityRole="button" accessibilityLabel={`Navigate to ${station.name}`} style={styles.go} hitSlop={8}>
          <Navigation size={iconSize.md} color={colors.textPrimary} fill={colors.textPrimary} />
        </Pressable>
      )}
    </Pressable>
  );
});

export function StationsScreen() {
  const navigation = useNavigation<TabScreenNavigation>();
  const insets = useSafeAreaInsets();
  const { height: winH } = useWindowDimensions();
  const sheetTop = Math.round(winH * 0.47);
  const mapRef = useRef<MapView>(null);
  const listRef = useRef<FlatList<StationVM>>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PowerFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>('s1');

  const visible = useMemo(
    () => stations.filter((s) => matchesFilter(s, filter) && s.name.toLowerCase().includes(query.trim().toLowerCase())).map(withDistance).sort((a, b) => a.km - b.km),
    [filter, query],
  );

  // Seleciona: a câmera do mapa voa até a estação e a lista rola até a linha correspondente.
  const select = useCallback((id: string) => {
    setSelectedId(id);
    const s = stations.find((x) => x.id === id);
    if (s) mapRef.current?.animateToRegion({ latitude: s.latitude - 0.004, longitude: s.longitude, latitudeDelta: 0.025, longitudeDelta: 0.025 }, 600);
    const i = visible.findIndex((x) => x.id === id);
    if (i >= 0) listRef.current?.scrollToIndex({ index: i, animated: true, viewPosition: 0 });
  }, [visible]);
  // Enquadra usuário + estações na parte visível do mapa (acima da bandeja de lista).
  const fit = useCallback(() => {
    mapRef.current?.fitToCoordinates([userLocation, ...visible], { edgePadding: { top: insets.top + 130, bottom: winH - sheetTop + 30, left: 50, right: 50 }, animated: true });
  }, [visible, insets.top, winH, sheetTop]);
  const goRoute = useCallback(() => navigation.navigate('Route'), [navigation]);

  return (
    <View style={styles.root}>
      <MapView ref={mapRef} style={StyleSheet.absoluteFill} userInterfaceStyle="dark" showsPointsOfInterests={false} showsCompass={false} pitchEnabled={false} onMapReady={fit}
        initialRegion={{ latitude: userLocation.latitude - 0.004, longitude: userLocation.longitude + 0.005, latitudeDelta: 0.07, longitudeDelta: 0.07 }}>
        <UserMarker coordinate={userLocation} />
        {visible.map((s) => <StationMarker key={s.id} coordinate={s} available={s.available} selected={s.id === selectedId} label={s.name} onPress={() => select(s.id)} />)}
      </MapView>

      <SafeAreaView edges={['top']} style={styles.top} pointerEvents="box-none">
        <View style={styles.search}>
          <Search size={iconSize.md} color={colors.textSecondary} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search charging stations" placeholderTextColor={colors.textSecondary} style={styles.input} accessibilityLabel="Search stations" />
        </View>
        <View style={styles.chips}>
          <Chip label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
          <Chip label="Fast ≥ 150 kW" active={filter === 'fast'} onPress={() => setFilter('fast')} icon={<Zap size={iconSize.sm} color={colors.primary} />} />
          <Chip label="Medium" active={filter === 'medium'} onPress={() => setFilter('medium')} icon={<Zap size={iconSize.sm} color={colors.primary} />} />
        </View>
      </SafeAreaView>

      <View style={[styles.sheet, { top: sheetTop }]}>
        <View style={styles.handle} />
        <AppText variant="headline" style={styles.sheetTitle}>{visible.length} stations nearby</AppText>
        <FlatList
          ref={listRef}
          data={visible}
          keyExtractor={(s) => s.id}
          getItemLayout={(_, index) => ({ length: ROW_H, offset: ROW_H * index, index })}
          renderItem={({ item }) => <StationRow station={item} selected={item.id === selectedId} onPress={select} onNavigate={goRoute} />}
          ListEmptyComponent={<AppText color="textSecondary" style={{ textAlign: 'center', padding: spacing.xxl }}>No stations match your filters.</AppText>}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: spacing.xl }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  top: { position: 'absolute', top: 0, left: 0, right: 0, gap: spacing.sm, paddingHorizontal: sizes.screenPadding, paddingTop: spacing.sm },
  search: { height: sizes.inputHeight + 4, borderRadius: radius.xl, backgroundColor: 'rgba(32,34,38,0.92)', flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, padding: 0 },
  chips: { flexDirection: 'row', gap: spacing.sm },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.background, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingTop: spacing.sm },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: spacing.sm },
  sheetTitle: { paddingHorizontal: sizes.screenPadding, paddingBottom: spacing.xs },
  row: { height: ROW_H, flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginHorizontal: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.lg },
  rowSelected: { backgroundColor: colors.surface },
  thumb: { width: 52, height: 52, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  go: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.navigation, alignItems: 'center', justifyContent: 'center' },
});
