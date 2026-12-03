import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpDown, ChevronLeft, CircleDot, MapPin, Send, Zap } from 'lucide-react-native';
import { AppText, Button, StationMarker } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { DestinationMarker } from '@/features/route-planner/components/DestinationMarker';
import { RouteMetric } from '@/features/route-planner/components/RouteMetric';
import { route, routePath } from '@/features/route-planner/data/route';
import { useRoutePlanner } from '@/features/route-planner/hooks/useRoutePlanner';
import { styles } from './RoutePlannerScreen.styles';

export function RoutePlannerScreen() {
  const { t } = useTranslation();
  const { goBack, mapRef, fit, swap, plan, count, origin, destinationLabel } = useRoutePlanner();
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
        <DestinationMarker coordinate={destination} />
        {count > routePath.length * 0.45 && (
          <StationMarker coordinate={stop} available selected={false} label={stop.name} onPress={() => {}} />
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
              <AppText variant="body" numberOfLines={1}>
                {origin}
              </AppText>
            </View>
            <View style={styles.field}>
              <MapPin size={iconSize.sm} color={colors.primary} fill={colors.primary} />
              <AppText variant="body" numberOfLines={1}>
                {destinationLabel}
              </AppText>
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
          <RouteMetric value={`${route.distanceKm} km`} label={t('route.distance')} />
          <RouteMetric value={route.durationLabel} label={t('route.totalTime')} />
          <RouteMetric value={`${route.arrivalBatteryPct}%`} label={t('route.arrivalBattery')} />
        </View>
        <View style={styles.stopRow}>
          <View style={styles.stopIcon}>
            <Zap size={iconSize.md} color={colors.energy} fill={colors.energy} />
          </View>
          <View style={styles.stopInfo}>
            <AppText variant="headline">{stop.name}</AppText>
            <AppText variant="caption" color="textSecondary">
              {t('route.chargingStop', { minutes: stop.minutes })}
            </AppText>
          </View>
        </View>
        <Button label={t('route.plan')} icon={<Send size={iconSize.md} color={colors.textPrimary} />} onPress={plan} />
      </View>
    </View>
  );
}
