import React from 'react';
import { FlatList, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import MapView from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Zap } from 'lucide-react-native';
import { Texto, Etiqueta, EstadoErro, EstadoCarregando, MarcadorEstacao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { LinhaEstacao } from '@/features/stations/components/StationRow';
import { MarcadorUsuario } from '@/features/stations/components/UserMarker';
import { ROW_H } from '@/features/stations/constants/estacoes';
import { userLocation } from '@/features/stations/data/estacoes';
import { useEstacoes } from '@/features/stations/hooks/useEstacoes';
import { styles } from './TelaEstacoes.estilos';

export function TelaEstacoes() {
  const { t } = useTranslation();
  const { height: winH } = useWindowDimensions();
  const sheetTop = Math.round(winH * 0.47);
  const { mapRef, listRef, query, setQuery, filter, setFilter, selectedId, visible, select, goRoute, isLoading, isError, refetch } =
    useEstacoes();

  return (
    <View style={styles.root}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        userInterfaceStyle="dark"
        showsPointsOfInterests={false}
        showsCompass={false}
        pitchEnabled={false}
        initialRegion={{ latitude: 38.667, longitude: -9.15, latitudeDelta: 0.37, longitudeDelta: 0.17 }}
      >
        <MarcadorUsuario coordinate={userLocation} />
        {visible.map(s => (
          <MarcadorEstacao
            key={s.id}
            coordinate={s}
            available={s.available}
            selected={s.id === selectedId}
            label={s.name}
            onPress={() => select(s.id)}
          />
        ))}
      </MapView>

      <SafeAreaView edges={['top']} style={styles.top} pointerEvents="box-none">
        <View style={styles.search}>
          <Search size={iconSize.md} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('stations.searchPlaceholder')}
            placeholderTextColor={colors.textSecondary}
            style={styles.input}
            accessibilityLabel={t('stations.searchLabel')}
          />
        </View>
        <View style={styles.chips}>
          <Etiqueta label={t('stations.filterAll')} active={filter === 'all'} onPress={() => setFilter('all')} />
          <Etiqueta
            label={t('stations.filterFast')}
            active={filter === 'fast'}
            onPress={() => setFilter('fast')}
            icon={<Zap size={iconSize.sm} color={colors.primary} />}
          />
          <Etiqueta
            label={t('stations.filterMedium')}
            active={filter === 'medium'}
            onPress={() => setFilter('medium')}
            icon={<Zap size={iconSize.sm} color={colors.primary} />}
          />
        </View>
      </SafeAreaView>

      <View style={[styles.sheet, { top: sheetTop }]}>
        <View style={styles.handle} />
        <Texto variant="headline" style={styles.sheetTitle}>
          {isLoading ? t('stations.loadingTitle') : t('stations.nearby', { count: visible.length })}
        </Texto>
        {isLoading ? (
          <EstadoCarregando />
        ) : isError ? (
          <EstadoErro onRetry={refetch} />
        ) : (
          <FlatList
            ref={listRef}
            data={visible}
            keyExtractor={s => s.id}
            getItemLayout={(_, index) => ({ length: ROW_H, offset: ROW_H * index, index })}
            renderItem={({ item }) => (
              <LinhaEstacao station={item} selected={item.id === selectedId} onPress={select} onNavigate={goRoute} />
            )}
            ListEmptyComponent={
              <Texto color="textSecondary" style={styles.empty}>
                {t('stations.empty')}
              </Texto>
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </View>
  );
}
