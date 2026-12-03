import React from 'react';
import { FlatList, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import MapView from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Zap } from 'lucide-react-native';
import { AppText, Chip, StationMarker } from '@/shared/components';
import { colors, iconSize } from '@/shared/theme';
import { StationRow } from '@/features/stations/components/StationRow';
import { UserMarker } from '@/features/stations/components/UserMarker';
import { ROW_H } from '@/features/stations/constants/stations';
import { userLocation } from '@/features/stations/data/stations';
import { useStations } from '@/features/stations/hooks/useStations';
import { styles } from './StationsScreen.styles';

export function StationsScreen() {
  const { height: winH } = useWindowDimensions();
  const sheetTop = Math.round(winH * 0.47);
  const { mapRef, listRef, query, setQuery, filter, setFilter, selectedId, visible, select, goRoute } = useStations();

  return (
    <View style={styles.root}>
      <MapView ref={mapRef} style={StyleSheet.absoluteFill} userInterfaceStyle="dark" showsPointsOfInterests={false} showsCompass={false} pitchEnabled={false}
        initialRegion={{ latitude: 38.667, longitude: -9.15, latitudeDelta: 0.37, longitudeDelta: 0.17 }}>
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
          ListEmptyComponent={<AppText color="textSecondary" style={styles.empty}>No stations match your filters.</AppText>}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}
