import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpDown, CircleDot, MapPin, Send, Zap } from 'lucide-react-native';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { MapCanvas } from '../components/MapCanvas';
import { ScreenHeader } from '../components/ScreenHeader';
import { colors, iconSize, radius, sizes, spacing } from '../theme';
import { route } from '../data/mock';
import { useGoBack } from '../navigation/useGoBack';

function LocationField({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <View style={styles.field}>
      {icon}
      <AppText variant="body" numberOfLines={1} style={{ flex: 1 }}>{text}</AppText>
    </View>
  );
}

function Metric({ value, label, icon }: { value: string; label: string; icon?: React.ReactNode }) {
  return (
    <View style={styles.metric}>
      <View style={styles.metricValue}><AppText variant="title2">{value}</AppText>{icon}</View>
      <AppText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>{label}</AppText>
    </View>
  );
}

export function RoutePlannerScreen() {
  const goBack = useGoBack();
  const [origin, setOrigin] = useState(route.origin);
  const [destination, setDestination] = useState(route.destination);

  const swap = () => { setOrigin(destination); setDestination(origin); };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Route Planner" align="center" onBack={goBack} />
      <View style={styles.fields}>
        <View style={{ flex: 1, gap: spacing.sm }}>
          <LocationField icon={<CircleDot size={iconSize.md} color={colors.textPrimary} />} text={origin} />
          <LocationField icon={<MapPin size={iconSize.md} color={colors.primary} fill={colors.primary} />} text={destination} />
        </View>
        <Pressable style={styles.swap} onPress={swap} accessibilityRole="button" accessibilityLabel="Swap locations" hitSlop={12}>
          <ArrowUpDown size={iconSize.md} color={colors.textPrimary} />
        </Pressable>
      </View>
      <MapCanvas height={250} route={route.path} stops={route.stops} user={route.path[0]} style={{ marginTop: spacing.md }} />
      <View style={styles.metrics}>
        <Metric value={`${route.distanceKm} km`} label="Total distance" />
        <Metric value={route.durationLabel} label="Estimated time" />
        <Metric value={`${route.arrivalBatteryPct}%`} label="Battery at arrival" />
        <Metric value={`${route.chargingStops}`} label="Charging stops" icon={<Zap size={iconSize.sm} color={colors.textPrimary} fill={colors.textPrimary} />} />
      </View>
      <View style={styles.cta}>
        <Button label="Plan Route" onPress={() => {}} icon={<Send size={iconSize.md} color={colors.textPrimary} />} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  fields: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: sizes.screenPadding },
  field: { height: sizes.inputHeight, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  swap: { padding: spacing.xs },
  metrics: { flexDirection: 'row', paddingHorizontal: sizes.screenPadding, paddingVertical: spacing.lg, backgroundColor: colors.surface, marginTop: -spacing.sm },
  metric: { flex: 1, alignItems: 'center', gap: spacing.xs },
  metricValue: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  cta: { padding: sizes.screenPadding, backgroundColor: colors.surface, flex: 1 },
});
