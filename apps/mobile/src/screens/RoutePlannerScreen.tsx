import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowUpDown, ChevronLeft, CircleDot, MapPin, Send, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { DestinationMarker, StationMarker } from '../components/MapMarkers';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { route, routePath } from '../data/mock';
import { useGoBack } from '../navigation/useGoBack';

const DRAW_MS = 1800;

// Revela a polilinha aos poucos (efeito "rota sendo traçada"). O contador avança por tempo
// decorrido (não por frame), então a duração é a mesma em qualquer taxa de atualização.
function useRouteReveal(total: number, runKey: number) {
  const [count, setCount] = useState(2);
  useEffect(() => {
    let raf = 0;
    const start = Date.now();
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / DRAW_MS);
      const eased = 1 - (1 - p) ** 3;
      setCount(Math.max(2, Math.round(eased * total)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total, runKey]);
  return count;
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.metric}>
      <AppText style={styles.metricValue}>{value}</AppText>
      <AppText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>{label}</AppText>
    </View>
  );
}

export function RoutePlannerScreen() {
  const goBack = useGoBack();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);
  const [swapped, setSwapped] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const count = useRouteReveal(routePath.length, runKey);
  const stop = route.stops[0];
  const destination = routePath[routePath.length - 1];
  const origin = swapped ? route.destination : route.origin;
  const dest = swapped ? route.origin : route.destination;

  const fit = useCallback(() => {
    mapRef.current?.fitToCoordinates(routePath, { edgePadding: { top: insets.top + 150, bottom: 330, left: 40, right: 40 }, animated: true });
  }, [insets.top]);

  return (
    <View style={styles.root}>
      <MapView ref={mapRef} style={StyleSheet.absoluteFill} userInterfaceStyle="dark" showsPointsOfInterests={false} showsCompass={false} onMapReady={fit}
        initialRegion={{ latitude: 39.9, longitude: -8.9, latitudeDelta: 3.6, longitudeDelta: 2.2 }}>
        {/* Duas camadas: halo largo translúcido + linha nítida por cima = brilho de navegação */}
        <Polyline coordinates={routePath.slice(0, count)} strokeColor={colors.navigationGlow} strokeWidth={12} lineCap="round" lineJoin="round" />
        <Polyline coordinates={routePath.slice(0, count)} strokeColor={colors.navigation} strokeWidth={4.5} lineCap="round" lineJoin="round" />
        <Marker coordinate={routePath[0]} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}><View style={styles.origin} /></Marker>
        <DestinationMarker coordinate={destination} />
        {count > routePath.length * 0.45 && <StationMarker coordinate={stop} available selected={false} label={stop.name} onPress={() => {}} />}
      </MapView>

      <SafeAreaView edges={['top']} style={styles.top} pointerEvents="box-none">
        <View style={styles.fieldsCard}>
          <Pressable onPress={goBack} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={12}><ChevronLeft size={iconSize.lg} color={colors.textPrimary} /></Pressable>
          <View style={{ flex: 1, gap: spacing.sm }}>
            <View style={styles.field}><CircleDot size={iconSize.sm} color={colors.textPrimary} /><AppText variant="body" numberOfLines={1}>{origin}</AppText></View>
            <View style={styles.field}><MapPin size={iconSize.sm} color={colors.primary} fill={colors.primary} /><AppText variant="body" numberOfLines={1}>{dest}</AppText></View>
          </View>
          <Pressable onPress={() => { setSwapped((v) => !v); setRunKey((k) => k + 1); }} accessibilityRole="button" accessibilityLabel="Swap locations" hitSlop={12}>
            <ArrowUpDown size={iconSize.md} color={colors.textPrimary} />
          </Pressable>
        </View>
      </SafeAreaView>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.metrics}>
          <Metric value={`${route.distanceKm} km`} label="Distance" />
          <Metric value={route.durationLabel} label="Total time" />
          <Metric value={`${route.arrivalBatteryPct}%`} label="Arrival battery" />
        </View>
        <View style={styles.stopRow}>
          <View style={styles.stopIcon}><Zap size={iconSize.md} color={colors.energy} fill={colors.energy} /></View>
          <View style={{ flex: 1 }}>
            <AppText variant="headline">{stop.name}</AppText>
            <AppText variant="caption" color="textSecondary">Charging stop · {stop.minutes} min · 10% → 80%</AppText>
          </View>
        </View>
        <Button label="Plan Route" icon={<Send size={iconSize.md} color={colors.textPrimary} />} onPress={() => { fit(); setRunKey((k) => k + 1); }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  top: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: sizes.screenPadding, paddingTop: spacing.sm },
  fieldsCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(32,34,38,0.94)', borderRadius: radius.xl, padding: spacing.md },
  field: { height: 38, borderRadius: radius.md, backgroundColor: colors.background, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  origin: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.textPrimary, borderWidth: 4, borderColor: colors.navigation },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: colors.background, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: sizes.screenPadding, gap: spacing.lg },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border },
  metrics: { flexDirection: 'row' },
  metric: { flex: 1, alignItems: 'center', gap: 2 },
  metricValue: { fontSize: 24, lineHeight: 30, fontWeight: '700', color: colors.textPrimary },
  stopRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md },
  stopIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.energySoft, alignItems: 'center', justifyContent: 'center' },
});
