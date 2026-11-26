import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { colors, iconSize, sizes, spacing } from '../theme';
import { AppText } from './AppText';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  align?: 'left' | 'center';
}

export function ScreenHeader({ title, onBack, right, align = 'left' }: ScreenHeaderProps) {
  return (
    <View style={styles.row}>
      {/* Lado esquerdo só existe quando há seta; sem ela o título alinha na margem da tela. */}
      {(onBack || align === 'center') && (
        <View style={styles.side}>
          {onBack && (
            <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={12}>
              <ChevronLeft size={iconSize.lg} color={colors.textPrimary} />
            </Pressable>
          )}
        </View>
      )}
      <AppText variant="title2" style={[styles.title, align === 'center' && { textAlign: 'center' }]} numberOfLines={1}>
        {title}
      </AppText>
      {(right || align === 'center') && <View style={[styles.side, styles.sideRight]}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: sizes.screenPadding, paddingVertical: spacing.md, minHeight: 52 },
  side: { width: 32 },
  sideRight: { alignItems: 'flex-end' },
  title: { flex: 1 },
});
