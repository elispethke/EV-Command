import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Marker } from 'react-native-maps';
import { Flag, Zap } from 'lucide-react-native';
import { colors } from '../theme';
import { LatLng } from '../utils/geo';

// Marcador do usuário: ponto azul com onda de pulso contínua (Reanimated, UI thread).
export function UserMarker({ coordinate }: { coordinate: LatLng }) {
  const reduce = useReducedMotion();
  const pulse = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    pulse.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.out(Easing.quad) }), -1, false);
    return () => cancelAnimation(pulse);
  }, [pulse, reduce]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.5 * (1 - pulse.value), transform: [{ scale: 1 + pulse.value * 2.2 }] }));
  return (
    // tracksViewChanges: o marcador anima, então o mapa precisa re-capturar a view.
    <Marker coordinate={coordinate} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges zIndex={5}>
      <View style={styles.userBox}>
        <Animated.View style={[styles.userRing, ring]} />
        <View style={styles.userDot} />
      </View>
    </Marker>
  );
}

interface StationMarkerProps { coordinate: LatLng; available: boolean; selected: boolean; onPress: () => void; label: string }

// Marcador de estação: círculo com raio; cresce com mola quando selecionado.
export function StationMarker({ coordinate, available, selected, onPress, label }: StationMarkerProps) {
  const scale = useSharedValue(selected ? 1.25 : 1);
  const [track, setTrack] = useState(true);
  useEffect(() => {
    setTrack(true);
    scale.value = withTiming(selected ? 1.25 : 1, { duration: 220 });
    const id = setTimeout(() => setTrack(false), 450); // depois de animar, para de re-capturar (performance)
    return () => clearTimeout(id);
  }, [selected, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const tint = available ? colors.energy : colors.warning;
  return (
    <Marker coordinate={coordinate} onPress={onPress} tracksViewChanges={track} anchor={{ x: 0.5, y: 0.5 }} accessibilityLabel={label} zIndex={selected ? 10 : 1}>
      <Animated.View style={[styles.pin, { borderColor: tint, backgroundColor: selected ? tint : colors.background }, style]}>
        <Zap size={14} color={selected ? colors.background : tint} fill={selected ? colors.background : tint} />
      </Animated.View>
    </Marker>
  );
}

export function DestinationMarker({ coordinate }: { coordinate: LatLng }) {
  return (
    <Marker coordinate={coordinate} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
      <View style={[styles.pin, { borderColor: colors.primary, backgroundColor: colors.primary }]}><Flag size={13} color={colors.textPrimary} fill={colors.textPrimary} /></View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  userBox: { width: 60, height: 60, alignItems: 'center', justifyContent: 'center' },
  userRing: { position: 'absolute', width: 22, height: 22, borderRadius: 11, backgroundColor: colors.navigation },
  userDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.navigation, borderWidth: 3, borderColor: colors.textPrimary },
  pin: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
