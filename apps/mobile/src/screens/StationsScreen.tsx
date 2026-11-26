import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, TextInput, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, Search, SlidersHorizontal, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Chip } from '../components/Chip';
import { MapCanvas } from '../components/MapCanvas';
import { ScreenHeader } from '../components/ScreenHeader';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { Station, stations } from '../data/mock';

type PowerFilter = 'all' | 'fast' | 'medium';

// Regra de negócio simples e pura (será extraída para core/algorithms no M3, com testes).
const matchesFilter = (s: Station, f: PowerFilter) => f === 'all' || (f === 'fast' ? s.powerKw >= 150 : s.powerKw >= 50 && s.powerKw < 150);

const StationRow = React.memo(function StationRowItem({ station }: { station: Station }) {
  return (
    <View style={styles.row}>
      <View style={styles.thumb}><Zap size={iconSize.lg} color={colors.energy} /></View>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="headline">{station.name}</AppText>
        <AppText variant="caption" color="textSecondary">{station.distanceKm} km · {station.etaMin} min</AppText>
        <View style={styles.avail}>
          <View style={[styles.dot, { backgroundColor: station.available ? colors.energy : colors.warning }]} />
          <AppText variant="caption" color={station.available ? 'energy' : 'warning'}>{station.available ? 'Available' : 'Busy'}</AppText>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 2 }}>
        <AppText variant="callout">€{station.pricePerKwh.toFixed(2)}/kWh</AppText>
        <AppText variant="caption" color="textSecondary">{station.powerKw} kW</AppText>
        <Heart size={iconSize.md} color={colors.textSecondary} />
      </View>
    </View>
  );
});

export function StationsScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PowerFilter>('all');

  // useMemo: filtragem O(n) só roda quando a lista, o filtro ou a busca mudam.
  // A busca será debounced (useDebounce) no M3. Quando a lista vier da API, `stations`
  // (os dados da query) entra nas dependências do useMemo.
  const visible = useMemo(
    () => stations.filter((s) => matchesFilter(s, filter) && s.name.toLowerCase().includes(query.trim().toLowerCase())),
    [filter, query],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Charging Stations" />
      <View style={styles.searchRow}>
        <View style={styles.search}>
          <Search size={iconSize.md} color={colors.textSecondary} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search for a charging station" placeholderTextColor={colors.textSecondary} style={styles.input} accessibilityLabel="Search stations" />
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Filters" style={styles.filterBtn}><SlidersHorizontal size={iconSize.md} color={colors.textPrimary} /></Pressable>
      </View>
      <View style={styles.chips}>
        <Chip label="All" active={filter === 'all'} onPress={() => setFilter('all')} />
        <Chip label="Fast (≥ 150 kW)" active={filter === 'fast'} onPress={() => setFilter('fast')} icon={<Zap size={iconSize.sm} color={colors.primary} />} />
        <Chip label="Medium (50 – 149 kW)" active={filter === 'medium'} onPress={() => setFilter('medium')} icon={<Zap size={iconSize.sm} color={colors.primary} />} />
      </View>
      <MapCanvas height={190} user={{ x: 52, y: 52 }} markers={visible.map((s) => ({ id: s.id, x: s.x, y: s.y, label: s.name }))} style={{ marginTop: spacing.md }} />
      <FlatList
        data={visible}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => <StationRow station={item} />}
        ListEmptyComponent={<AppText color="textSecondary" style={{ textAlign: 'center', padding: spacing.xxl }}>No stations match your filters.</AppText>}
        style={styles.sheet}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: sizes.screenPadding },
  search: { flex: 1, height: sizes.inputHeight, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  input: { flex: 1, color: colors.textPrimary, fontSize: 14, padding: 0 },
  filterBtn: { width: sizes.inputHeight, height: sizes.inputHeight, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  chips: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: sizes.screenPadding, marginTop: spacing.md },
  sheet: { flex: 1, backgroundColor: colors.surface, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, marginTop: -spacing.lg, paddingTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: sizes.screenPadding, paddingVertical: spacing.md },
  thumb: { width: 64, height: 56, borderRadius: radius.md, backgroundColor: colors.energySoft, alignItems: 'center', justifyContent: 'center' },
  avail: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
