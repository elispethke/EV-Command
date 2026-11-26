import React, { useEffect, useMemo } from 'react';
import Animated, { cancelAnimation, Easing, useAnimatedProps, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// PRNG determinístico (mulberry32): mesma "aleatoriedade" a cada render, sem Math.random
// no render (que mudaria as partículas a cada atualização) e testável.
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ParticleSpec {
  x: number;
  size: number;
  duration: number;
  delay: number;
  maxOpacity: number;
  drift: number;
}

interface ParticleProps {
  spec: ParticleSpec;
  yBottom: number;
  yTop: number;
  color: string;
  active: boolean;
}

function Particle({ spec, yBottom, yTop, color, active }: ParticleProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      cancelAnimation(progress);
      progress.value = 0;
      return undefined;
    }
    // Cada partícula tem duração e atraso próprios: evita o padrão repetitivo óbvio.
    progress.value = withDelay(spec.delay, withRepeat(withTiming(1, { duration: spec.duration, easing: Easing.linear }), -1, false));
    return () => cancelAnimation(progress);
  }, [active, progress, spec.delay, spec.duration]);

  // Roda na thread de UI (worklet): sem passar pela thread JS a cada frame.
  const animatedProps = useAnimatedProps(() => ({
    cy: yBottom - progress.value * (yBottom - yTop),
    cx: spec.x + Math.sin(progress.value * Math.PI * 2) * spec.drift,
    opacity: Math.sin(progress.value * Math.PI) * spec.maxOpacity, // nasce e some suavemente
  }));

  return <AnimatedCircle r={spec.size} fill={color} animatedProps={animatedProps} />;
}

interface EnergyParticlesProps {
  count: number;
  x0: number;
  x1: number;
  yBottom: number;
  yTop: number;
  seed: number;
  color: string;
  active: boolean;
  minSize?: number;
  maxSize?: number;
}

// Deve ser renderizado dentro de um <Svg>.
export function EnergyParticles({ count, x0, x1, yBottom, yTop, seed, color, active, minSize = 1, maxSize = 2.8 }: EnergyParticlesProps) {
  const specs = useMemo<ParticleSpec[]>(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      x: x0 + rand() * (x1 - x0),
      size: minSize + rand() * (maxSize - minSize),
      duration: 2600 + rand() * 3800,
      delay: rand() * 3000,
      maxOpacity: 0.35 + rand() * 0.55,
      drift: 2 + rand() * 6,
    }));
  }, [count, x0, x1, seed, minSize, maxSize]);

  return (
    <>
      {specs.map((spec, i) => (
        <Particle key={i} spec={spec} yBottom={yBottom} yTop={yTop} color={color} active={active} />
      ))}
    </>
  );
}
