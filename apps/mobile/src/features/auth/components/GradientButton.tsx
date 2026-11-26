import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { ArrowRight, Check } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { colors, radius, sizes } from '../../../theme';

export type ButtonStatus = 'idle' | 'loading' | 'success';
interface GradientButtonProps { label: string; onPress: () => void; status?: ButtonStatus; disabled?: boolean; testID?: string }

export function GradientButton({ label, onPress, status = 'idle', disabled, testID }: GradientButtonProps) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const inactive = disabled || status !== 'idle'; // bloqueia envios simultâneos
  return (
    <Animated.View style={style}>
      <Pressable testID={testID} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: inactive, busy: status === 'loading' }}
        disabled={inactive} onPress={onPress} onPressIn={() => { scale.value = withSpring(0.97); }} onPressOut={() => { scale.value = withSpring(1); }} style={styles.btn}>
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="btn" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={colors.redDeep} />
              <Stop offset="1" stopColor={status === 'success' ? colors.success : colors.primary} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#btn)" />
        </Svg>
        <View style={styles.row}>
          {status === 'loading' ? <ActivityIndicator color={colors.textPrimary} /> : status === 'success' ? <Check size={22} color={colors.textPrimary} /> : (
            <>
              <AppText variant="headline" style={styles.label}>{label}</AppText>
              <ArrowRight size={20} color={colors.textPrimary} style={styles.arrow} />
            </>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: { height: sizes.buttonHeight + 4, borderRadius: radius.md, overflow: 'hidden', justifyContent: 'center' },
  row: { alignItems: 'center', justifyContent: 'center' },
  label: { textAlign: 'center' },
  arrow: { position: 'absolute', right: 18 },
});
