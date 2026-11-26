import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '../theme';

interface SkeletonProps {
  height: number;
  width?: ViewStyle['width'];
  borderRadius?: number;
}

export function Skeleton({ height, width = '100%', borderRadius = radius.md }: SkeletonProps) {
  // useRef guarda o valor animado entre renderizações sem disparar re-render.
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 800, useNativeDriver: true }),
      ]),
    );
    loop.start();
    // Cleanup: sem parar a animação ao desmontar haveria vazamento de memória.
    return () => loop.stop();
  }, [opacity]);

  return <Animated.View style={[styles.base, { height, width, borderRadius, opacity }]} />;
}

const styles = StyleSheet.create({ base: { backgroundColor: colors.surfaceElevated } });
