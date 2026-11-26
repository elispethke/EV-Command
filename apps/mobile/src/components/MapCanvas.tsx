import React from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { MapPin } from 'lucide-react-native';
import { colors } from '../theme';

// Coordenadas normalizadas 0..100 (x da esquerda p/ direita, y de cima p/ baixo).
export interface MapPoint {
  id: string;
  x: number;
  y: number;
  label?: string;
}

interface MapCanvasProps {
  height: number;
  markers?: MapPoint[];
  user?: { x: number; y: number };
  route?: { x: number; y: number }[];
  stops?: MapPoint[];
  style?: StyleProp<ViewStyle>;
  onMarkerPress?: (id: string) => void;
}

// Mapa estilizado em SVG para a fundação visual (M1). Coordenadas aqui são de tela (0..100).
// No M3 o domínio passa a guardar lat/lng e este componente projeta para a tela (ou vira
// MapLibre); a interface de props NÃO será idêntica, e isso está previsto.
export function MapCanvas({ height, markers = [], user, route, stops = [], style, onMarkerPress }: MapCanvasProps) {
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  const px = (x: number) => (x / 100) * size.w;
  const py = (y: number) => (y / 100) * size.h;

  return (
    <View style={[styles.wrap, { height }, style]} onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {size.w > 0 && (
        <>
          <Svg width={size.w} height={size.h} style={StyleSheet.absoluteFill}>
            <Rect width={size.w} height={size.h} fill={colors.mapBackground} />
            {/* Malha viária estilizada */}
            <G stroke={colors.border} strokeWidth={1} opacity={0.9}>
              {[10, 28, 46, 64, 82].map((p) => (
                <Line key={`h${p}`} x1={0} x2={size.w} y1={py(p)} y2={py(p + (p % 20) / 4)} />
              ))}
              {[8, 24, 42, 60, 78, 94].map((p) => (
                <Line key={`v${p}`} x1={px(p)} x2={px(p + 12)} y1={0} y2={size.h} />
              ))}
            </G>
            {route && route.length > 1 && (
              <>
                <Path d={`M${route.map((p) => `${px(p.x)},${py(p.y)}`).join(' L')}`} stroke={colors.navigationGlow} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <Path d={`M${route.map((p) => `${px(p.x)},${py(p.y)}`).join(' L')}`} stroke={colors.navigation} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}
            {user && (
              <>
                <Circle cx={px(user.x)} cy={py(user.y)} r={22} fill={colors.navigationGlow} />
                <Circle cx={px(user.x)} cy={py(user.y)} r={7} fill={colors.navigation} stroke={colors.textPrimary} strokeWidth={2} />
              </>
            )}
          </Svg>
          {markers.map((m) => (
            <Pressable key={m.id} onPress={() => onMarkerPress?.(m.id)} accessibilityRole="button" accessibilityLabel={m.label ?? 'Charging station'}
              hitSlop={8} style={[styles.pin, { left: px(m.x) - 14, top: py(m.y) - 28 }]}>
              <MapPin size={28} color={colors.primary} fill={colors.primary} />
            </Pressable>
          ))}
          {stops.map((s) => (
            <View key={s.id} style={[styles.stop, { left: px(s.x) - 13, top: py(s.y) - 13 }]} />
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden', backgroundColor: colors.mapBackground },
  pin: { position: 'absolute' },
  stop: { position: 'absolute', width: 26, height: 26, borderRadius: 13, backgroundColor: colors.background, borderWidth: 2, borderColor: colors.textPrimary },
});
