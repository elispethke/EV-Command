import React, { useEffect } from 'react';
import Animated, { cancelAnimation, Easing, SharedValue, useAnimatedProps, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { Path } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);

// Gera o contorno de uma onda senoidal fechada embaixo. Worklet: roda na thread de UI.
// Custo por frame: O(largura / passo) pontos por camada (~35), irrelevante para o 60 FPS.
function wavePath(left: number, right: number, baseY: number, bottom: number, amp: number, wavelength: number, phase: number): string {
  'worklet';
  let d = `M${left} ${bottom} L${left} ${baseY + amp * Math.sin(phase)}`;
  for (let x = left + 6; x <= right; x += 6) {
    d += ` L${x} ${baseY + amp * Math.sin(((x - left) / wavelength) * Math.PI * 2 + phase)}`;
  }
  return `${d} L${right} ${bottom} Z`;
}

interface LayerSpec {
  amp: number;
  wavelength: number;
  duration: number;
  direction: 1 | -1;
  opacity: number;
}

// Camadas com amplitude, comprimento e velocidade diferentes dão o movimento orgânico.
// Durações distintas (em vez de multiplicadores de fase) mantêm o loop contínuo, sem "salto".
const LAYERS: LayerSpec[] = [
  { amp: 6, wavelength: 150, duration: 5200, direction: 1, opacity: 0.32 },
  { amp: 8, wavelength: 210, duration: 7800, direction: -1, opacity: 0.22 },
  { amp: 4, wavelength: 95, duration: 3900, direction: 1, opacity: 0.18 },
];

interface WaveLayerProps extends LayerSpec {
  cx: number;
  cy: number;
  radius: number;
  level: SharedValue<number>; // 0..100, vem do percentual (também animado)
  active: boolean;
  fill: string;
}

function WaveLayer({ cx, cy, radius, level, active, fill, amp, wavelength, duration, direction, opacity }: WaveLayerProps) {
  const t = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      cancelAnimation(t);
      return undefined;
    }
    t.value = 0;
    t.value = withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(t);
  }, [active, duration, t]);

  const animatedProps = useAnimatedProps(() => {
    // A altura da água reage ao percentual: de ~12% (vazio) a ~62% (cheio) do diâmetro.
    const fraction = 0.12 + 0.5 * (level.value / 100);
    const baseY = cy + radius - fraction * 2 * radius;
    return { d: wavePath(cx - radius, cx + radius, baseY, cy + radius + 4, amp, wavelength, t.value * Math.PI * 2 * direction) };
  });

  return <AnimatedPath animatedProps={animatedProps} fill={fill} opacity={opacity} />;
}

interface EnergyWavesProps {
  cx: number;
  cy: number;
  radius: number;
  level: SharedValue<number>;
  active: boolean;
  fill: string;
}

// Deve ser renderizado dentro de um <Svg> e de um <G clipPath> circular.
export function EnergyWaves(props: EnergyWavesProps) {
  return (
    <>
      {LAYERS.map((layer) => (
        <WaveLayer key={layer.duration} {...props} {...layer} />
      ))}
    </>
  );
}
