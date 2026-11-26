import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { AppText } from '../../../components/AppText';
import { colors, radius, sizes, spacing } from '../../../theme';

// Cores da marca Google (exigência de branding do botão): únicas exceções ao uso de tokens do tema.
const G = { blue: '#4285F4', green: '#34A853', yellow: '#FBBC05', red: '#EA4335' };

export function GoogleButton({ onPress, loading, disabled }: { onPress: () => void; loading?: boolean; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Continue with Google" disabled={disabled || loading} onPress={onPress}
      style={({ pressed }) => [styles.btn, pressed && { opacity: 0.8 }, (disabled || loading) && { opacity: 0.6 }]}>
      {loading ? <ActivityIndicator color={colors.textPrimary} /> : (
        <>
          <Svg width={22} height={22} viewBox="0 0 48 48">
            <Path fill={G.blue} d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
            <Path fill={G.green} d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
            <Path fill={G.yellow} d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
            <Path fill={G.red} d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
          </Svg>
          <AppText variant="headline">Continue with Google</AppText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { height: sizes.buttonHeight + 2, borderRadius: radius.md, backgroundColor: colors.fieldBg, borderWidth: 1, borderColor: colors.fieldBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.md },
});
