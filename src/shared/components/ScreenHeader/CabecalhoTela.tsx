import React from 'react';
import { Pressable, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { Texto } from '@/shared/components/AppText';
import { CabecalhoTelaProps } from './CabecalhoTela.tipos';
import { styles } from './CabecalhoTela.estilos';

export function CabecalhoTela({ title, onBack, right, align = 'left' }: CabecalhoTelaProps) {
  const { t } = useTranslation();
  return (
    <View style={styles.row}>
      {/* Lado esquerdo só existe quando há seta; sem ela o título alinha na margem da tela. */}
      {(onBack || align === 'center') && (
        <View style={styles.side}>
          {onBack && (
            <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel={t('common.goBack')} hitSlop={12}>
              <ChevronLeft size={iconSize.lg} color={colors.textPrimary} />
            </Pressable>
          )}
        </View>
      )}
      <Texto variant="title2" style={[styles.title, align === 'center' && styles.titleCenter]} numberOfLines={1}>
        {title}
      </Texto>
      {(right || align === 'center') && <View style={[styles.side, styles.sideRight]}>{right}</View>}
    </View>
  );
}
