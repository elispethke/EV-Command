import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpDown, ChevronLeft, CircleDot, MapPin, Send, Zap } from 'lucide-react-native';
import { Texto, Botao, MarcadorEstacao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { MarcadorDestino } from '@/features/route/components/DestinationMarker';
import { MetricaRota } from '@/features/route/components/RouteMetric';
import { route, routePath } from '@/features/route/data/rota';
import { usePlanejadorRota } from '@/features/route/hooks/usePlanejadorRota';
import { styles } from './TelaRota.estilos';

export function TelaRota() {
  const { t } = useTranslation();
  const { goBack, mapRef, fit, swap, plan, count, origin, destinationLabel } = usePlanejadorRota();
  const stop = route.stops[0];
  const destination = routePath[routePath.length - 1];

  return (
    <View style={styles.root}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        userInterfaceStyle="dark"
        showsPointsOfInterests={false}
        showsCompass={false}
        onMapReady={fit}
        initialRegion={{ latitude: 39.9, longitude: -8.9, latitudeDelta: 3.6, longitudeDelta: 2.2 }}
      >
        {/* Duas camadas: halo largo translúcido + linha nítida por cima = brilho de navegação */}
        <Polyline
          coordinates={routePath.slice(0, count)}
          strokeColor={colors.navigationGlow}
          strokeWidth={12}
          lineCap="round"
          lineJoin="round"
        />
        <Polyline
          coordinates={routePath.slice(0, count)}
          strokeColor={colors.navigation}
          strokeWidth={4.5}
          lineCap="round"
          lineJoin="round"
        />
        <Marker coordinate={routePath[0]} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
          <View style={styles.origin} />
        </Marker>
        <MarcadorDestino coordinate={destination} />
        {count > routePath.length * 0.45 && (
          <MarcadorEstacao coordinate={stop} available selected={false} label={stop.name} onPress={() => {}} />
        )}
      </MapView>

      <SafeAreaView edges={['top']} style={styles.top} pointerEvents="box-none">
        <View style={styles.fieldsCard}>
          <Pressable onPress={goBack} accessibilityRole="button" accessibilityLabel={t('common.goBack')} hitSlop={12}>
            <ChevronLeft size={iconSize.lg} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.fields}>
            <View style={styles.field}>
              <CircleDot size={iconSize.sm} color={colors.textPrimary} />
              <Texto variant="body" numberOfLines={1}>
                {origin}
              </Texto>
            </View>
            <View style={styles.field}>
              <MapPin size={iconSize.sm} color={colors.primary} fill={colors.primary} />
              <Texto variant="body" numberOfLines={1}>
                {destinationLabel}
              </Texto>
            </View>
          </View>
          <Pressable onPress={swap} accessibilityRole="button" accessibilityLabel={t('route.swap')} hitSlop={12}>
            <ArrowUpDown size={iconSize.md} color={colors.textPrimary} />
          </Pressable>
        </View>
      </SafeAreaView>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.metrics}>
          <MetricaRota value={`${route.distanceKm} km`} label={t('route.distance')} />
          <MetricaRota value={route.durationLabel} label={t('route.totalTime')} />
          <MetricaRota value={`${route.arrivalBatteryPct}%`} label={t('route.arrivalBattery')} />
        </View>
        <View style={styles.stopRow}>
          <View style={styles.stopIcon}>
            <Zap size={iconSize.md} color={colors.energy} fill={colors.energy} />
          </View>
          <View style={styles.stopInfo}>
            <Texto variant="headline">{stop.name}</Texto>
            <Texto variant="caption" color="textSecondary">
              {t('route.chargingStop', { minutes: stop.minutes })}
            </Texto>
          </View>
        </View>
        <Botao label={t('route.plan')} icon={<Send size={iconSize.md} color={colors.textPrimary} />} onPress={plan} />
      </View>
    </View>
  );
}
