import React, { useEffect, useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Animated, { Easing, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Svg, { Circle, ClipPath, Defs, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { colors, typography } from '../theme';

type NativeTextProps = TextInputProps & { text?: string };
const AnimatedInput = Animated.createAnimatedComponent(TextInput as React.ComponentType<NativeTextProps>);
const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedRect = Animated.createAnimatedComponent(Rect);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const N = 72; // amostras desenhadas: dados de 7, 12 ou 30 pontos viram a mesma malha e podem "morfar"
const PAD = { top: 10, bottom: 24, side: 4 };

// Interpolação Catmull-Rom: curva suave que passa pelos pontos reais (sem "quinas" de linha reta).
function resample(values: number[]): number[] {
  const out: number[] = [];
  const last = values.length - 1;
  for (let k = 0; k < N; k++) {
    const u = (k / (N - 1)) * last;
    const i = Math.min(last - 1, Math.floor(u));
    const f = u - i;
    const p0 = values[Math.max(0, i - 1)], p1 = values[i], p2 = values[Math.min(last, i + 1)], p3 = values[Math.min(last, i + 2)];
    out.push(0.5 * (2 * p1 + (-p0 + p2) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (-p0 + 3 * p1 - 3 * p2 + p3) * f * f * f));
  }
  return out;
}

const domainOf = (v: number[]) => {
  const lo = Math.min(...v), hi = Math.max(...v), pad = (hi - lo || 1) * 0.18;
  return [lo - pad, hi + pad];
};

interface SmoothChartProps {
  values: number[];
  labels?: string[];
  height?: number;
  color?: string;
  compact?: boolean; // versão pequena (sparkline): sem eixos nem gesto
  unit?: string;
  decimals?: number;
}

export function SmoothChart({ values, labels = [], height = 200, color = colors.primary, compact, unit = '', decimals = 1 }: SmoothChartProps) {
  const reduce = useReducedMotion();
  const [width, setWidth] = useState(0);
  const sampled = useMemo(() => resample(values), [values]);
  const dom = useMemo(() => domainOf(sampled), [sampled]);

  // Estado de animação na UI thread: dois quadros (from/to) e o progresso t entre eles.
  const fromV = useSharedValue<number[]>(sampled);
  const toV = useSharedValue<number[]>(sampled);
  const fromD = useSharedValue<number[]>(dom);
  const toD = useSharedValue<number[]>(dom);
  const t = useSharedValue(1);
  const reveal = useSharedValue(reduce ? 1 : 0);
  const touch = useSharedValue(0);
  const touchX = useSharedValue(0);
  const W = useSharedValue(0);
  const H = height - PAD.top - PAD.bottom;

  useEffect(() => { reveal.value = reduce ? 1 : withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) }); }, [reveal, reduce]);

  // Troca de período/métrica: o quadro atual (mesmo que a animação anterior esteja no meio) vira "from".
  useEffect(() => {
    const k = t.get();
    const f = fromV.get(), g = toV.get(), fd = fromD.get(), gd = toD.get();
    fromV.set(f.map((v, i) => v + (g[i] - v) * k));
    fromD.set([fd[0] + (gd[0] - fd[0]) * k, fd[1] + (gd[1] - fd[1]) * k]);
    toV.set(sampled);
    toD.set(dom);
    t.set(0);
    t.set(reduce ? 1 : withTiming(1, { duration: 750, easing: Easing.inOut(Easing.cubic) }));
  }, [sampled, dom, reduce, t, fromV, toV, fromD, toD]);

  const onLayout = (e: LayoutChangeEvent) => { setWidth(e.nativeEvent.layout.width); W.value = e.nativeEvent.layout.width; };

  const lineProps = useAnimatedProps(() => {
    const w = W.value - PAD.side * 2;
    const lo = fromD.value[0] + (toD.value[0] - fromD.value[0]) * t.value;
    const hi = fromD.value[1] + (toD.value[1] - fromD.value[1]) * t.value;
    let d = '';
    for (let i = 0; i < N; i++) {
      const v = fromV.value[i] + (toV.value[i] - fromV.value[i]) * t.value;
      d += `${i ? 'L' : 'M'}${(PAD.side + (i / (N - 1)) * w).toFixed(1)},${(PAD.top + H - ((v - lo) / (hi - lo)) * H).toFixed(1)} `;
    }
    return { d };
  });
  const areaProps = useAnimatedProps(() => {
    const w = W.value - PAD.side * 2;
    const lo = fromD.value[0] + (toD.value[0] - fromD.value[0]) * t.value;
    const hi = fromD.value[1] + (toD.value[1] - fromD.value[1]) * t.value;
    let d = '';
    for (let i = 0; i < N; i++) {
      const v = fromV.value[i] + (toV.value[i] - fromV.value[i]) * t.value;
      d += `${i ? 'L' : 'M'}${(PAD.side + (i / (N - 1)) * w).toFixed(1)},${(PAD.top + H - ((v - lo) / (hi - lo)) * H).toFixed(1)} `;
    }
    return { d: `${d}L${(PAD.side + w).toFixed(1)},${PAD.top + H} L${PAD.side},${PAD.top + H} Z` };
  });
  const clipProps = useAnimatedProps(() => ({ width: Math.max(0, W.value * reveal.value) }));

  // Cursor interativo: valor lido na posição do dedo, direto do quadro interpolado atual.
  const idx = () => { 'worklet'; return Math.round(Math.min(1, Math.max(0, (touchX.value - PAD.side) / Math.max(1, W.value - PAD.side * 2))) * (N - 1)); };
  const valueAt = () => { 'worklet'; const i = idx(); return fromV.value[i] + (toV.value[i] - fromV.value[i]) * t.value; };
  const cursorLine = useAnimatedProps(() => {
    const x = PAD.side + (idx() / (N - 1)) * (W.value - PAD.side * 2);
    return { x1: x, x2: x, opacity: touch.value };
  });
  const cursorDot = useAnimatedProps(() => {
    const lo = fromD.value[0] + (toD.value[0] - fromD.value[0]) * t.value;
    const hi = fromD.value[1] + (toD.value[1] - fromD.value[1]) * t.value;
    return { cx: PAD.side + (idx() / (N - 1)) * (W.value - PAD.side * 2), cy: PAD.top + H - ((valueAt() - lo) / (hi - lo)) * H, opacity: touch.value };
  });
  const readout = useAnimatedProps(() => ({ text: `${valueAt().toFixed(decimals)} ${unit}`, opacity: touch.value } as never));

  const pan = Gesture.Pan()
    .activeOffsetX([-6, 6])
    .onBegin((e) => { touchX.value = e.x; touch.value = withTiming(1, { duration: 120 }); })
    .onUpdate((e) => { touchX.value = e.x; })
    .onFinalize(() => { touch.value = withTiming(0, { duration: 250 }); });

  const gid = `g-${color.replace(/[^a-z0-9]/gi, '')}`;
  const ticks = labels.length;
  return (
    <GestureDetector gesture={compact ? Gesture.Manual() : pan}>
      <View onLayout={onLayout} style={{ height }}>
        {width > 0 && (
          <Svg width={width} height={height}>
            <Defs>
              <LinearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color} stopOpacity="0.38" />
                <Stop offset="1" stopColor={color} stopOpacity="0" />
              </LinearGradient>
              <ClipPath id={`clip-${gid}`}><AnimatedRect x={0} y={0} height={height} animatedProps={clipProps} /></ClipPath>
            </Defs>
            {!compact && [0.25, 0.5, 0.75].map((f) => (
              <Line key={f} x1={0} x2={width} y1={PAD.top + H * f} y2={PAD.top + H * f} stroke={colors.border} strokeWidth={0.5} strokeDasharray="2 5" />
            ))}
            <AnimatedPath animatedProps={areaProps} fill={`url(#${gid})`} clipPath={`url(#clip-${gid})`} />
            <AnimatedPath animatedProps={lineProps} stroke={color} strokeWidth={compact ? 2 : 2.5} fill="none" strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#clip-${gid})`} />
            {!compact && <AnimatedLine y1={PAD.top} y2={PAD.top + H} stroke={colors.textSecondary} strokeWidth={1} strokeDasharray="3 3" animatedProps={cursorLine} />}
            {!compact && <AnimatedCircle r={5} fill={colors.background} stroke={color} strokeWidth={2.5} animatedProps={cursorDot} />}
            {!compact && labels.map((l, i) => (
              <SvgText key={l} x={PAD.side + (i / Math.max(1, ticks - 1)) * (width - PAD.side * 2)} y={height - 6} fill={colors.textSecondary} fontSize={10}
                textAnchor={i === 0 ? 'start' : i === ticks - 1 ? 'end' : 'middle'}>{l}</SvgText>
            ))}
          </Svg>
        )}
        {!compact && <AnimatedInput editable={false} pointerEvents="none" defaultValue="" animatedProps={readout} style={styles.readout} />}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  readout: { ...typography.callout, position: 'absolute', top: -2, right: 0, color: colors.textPrimary, padding: 0, fontVariant: ['tabular-nums'], textAlign: 'right' },
});
