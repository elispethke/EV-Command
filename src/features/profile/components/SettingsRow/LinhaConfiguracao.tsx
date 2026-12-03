import React from 'react';
import { Pressable, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { colors, iconSize } from '@/shared/theme';
import { LinhaConfiguracaoProps } from './LinhaConfiguracao.tipos';
import { styles } from './LinhaConfiguracao.estilos';

export function LinhaConfiguracao({ icon, label, onPress, detail, destructive, last }: LinhaConfiguracaoProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, !last && styles.divider, pressed && styles.pressed]}
    >
      <View style={styles.icon}>{icon}</View>
      <Texto variant="body" color={destructive ? 'primary' : 'textPrimary'} style={styles.label}>
        {label}
      </Texto>
      {detail ? (
        <Texto variant="callout" color="textSecondary">
          {detail}
        </Texto>
      ) : null}
      {!destructive && <ChevronRight size={iconSize.md} color={colors.textSecondary} />}
    </Pressable>
  );
}
