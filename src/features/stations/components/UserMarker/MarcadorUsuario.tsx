import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Marker } from 'react-native-maps';
import { MarcadorUsuarioProps } from './MarcadorUsuario.tipos';
import { styles } from './MarcadorUsuario.estilos';

// Marcador do usuário: ponto azul com onda de pulso contínua (Reanimated, UI thread).
export function MarcadorUsuario({ coordinate }: MarcadorUsuarioProps) {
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
      <View style={styles.box}>
        <Animated.View style={[styles.ring, ring]} />
        <View style={styles.dot} />
      </View>
    </Marker>
  );
}
