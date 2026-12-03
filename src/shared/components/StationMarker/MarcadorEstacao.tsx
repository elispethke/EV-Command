import React, { useEffect, useState } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Marker } from 'react-native-maps';
import { Zap } from 'lucide-react-native';
import { colors } from '@/shared/theme';
import { MarcadorEstacaoProps } from './MarcadorEstacao.tipos';
import { styles } from './MarcadorEstacao.estilos';

// Marcador de estação: círculo com raio; cresce com mola quando selecionado.
export function MarcadorEstacao({ coordinate, available, selected, onPress, label }: MarcadorEstacaoProps) {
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
    <Marker
      coordinate={coordinate}
      onPress={onPress}
      tracksViewChanges={track}
      anchor={{ x: 0.5, y: 0.5 }}
      accessibilityLabel={label}
      zIndex={selected ? 10 : 1}
    >
      <Animated.View style={[styles.pin, { borderColor: tint, backgroundColor: selected ? tint : colors.background }, style]}>
        <Zap size={14} color={selected ? colors.background : tint} fill={selected ? colors.background : tint} />
      </Animated.View>
    </Marker>
  );
}
