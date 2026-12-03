import React, { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { ChevronDown, ChevronUp, Mail } from 'lucide-react-native';
import { Texto, Botao, Cartao } from '@/shared/components';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { SubTela } from '@/features/profile/components/SubScreen';
import { FAQ, SUPPORT_MAILTO } from '@/features/profile/constants/perfil';
import { styles } from './TelaAjuda.estilos';

export function TelaAjuda() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SubTela title={t('profile.help')}>
      <Cartao style={styles.card}>
        {FAQ.map((f, i) => (
          <Pressable
            key={f.id}
            onPress={() => setOpen(open === i ? null : i)}
            accessibilityRole="button"
            accessibilityState={{ expanded: open === i }}
            style={styles.item}
          >
            <View style={styles.question}>
              <Texto variant="body" style={styles.questionText}>
                {t(f.q)}
              </Texto>
              {open === i ? (
                <ChevronUp size={iconSize.md} color={colors.textSecondary} />
              ) : (
                <ChevronDown size={iconSize.md} color={colors.textSecondary} />
              )}
            </View>
            {open === i && (
              <Texto variant="callout" color="textSecondary">
                {t(f.a)}
              </Texto>
            )}
          </Pressable>
        ))}
      </Cartao>
      <Botao
        label={t('profile.helpScreen.contact')}
        icon={<Mail size={iconSize.md} color={colors.textPrimary} />}
        onPress={() => Linking.openURL(SUPPORT_MAILTO)}
      />
    </SubTela>
  );
}
