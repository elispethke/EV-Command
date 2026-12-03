import React, { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Controller, FieldValues } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react-native';
import { Texto } from '@/shared/components/AppText';
import { translate, useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { CampoAutenticacaoProps } from './CampoAutenticacao.tipos';
import { E2E, ICONS } from './CampoAutenticacao.constantes';
import { styles } from './CampoAutenticacao.estilos';

export function CampoAutenticacao<T extends FieldValues>({
  control,
  name,
  label,
  icon,
  error,
  secure,
  ...input
}: CampoAutenticacaoProps<T>) {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState(!!secure);
  const focus = useSharedValue(0);
  const Icon = ICONS[icon];
  const boxStyle = useAnimatedStyle(() => ({ borderColor: interpolateColor(focus.value, [0, 1], [colors.fieldBorder, colors.primary]) }));
  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.box, boxStyle, !!error && styles.invalid]}>
        <Icon size={iconSize.md} color={colors.textSecondary} />
        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <TextInput
              {...input}
              textContentType={E2E ? 'oneTimeCode' : input.textContentType}
              autoComplete={E2E ? 'off' : input.autoComplete}
              value={field.value as string}
              onChangeText={field.onChange}
              onBlur={() => {
                field.onBlur();
                focus.value = withTiming(0, { duration: 180 });
              }}
              onFocus={() => {
                focus.value = withTiming(1, { duration: 180 });
              }}
              placeholder={label}
              placeholderTextColor={colors.textSecondary}
              accessibilityLabel={label}
              secureTextEntry={hidden}
              style={styles.input}
            />
          )}
        />
        {secure && (
          <Pressable
            onPress={() => setHidden(h => !h)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={hidden ? t('auth.showPassword') : t('auth.hidePassword')}
          >
            {hidden ? <Eye size={iconSize.md} color={colors.textSecondary} /> : <EyeOff size={iconSize.md} color={colors.textSecondary} />}
          </Pressable>
        )}
      </Animated.View>
      {error ? (
        <Texto variant="caption" style={styles.error}>
          {translate(error)}
        </Texto>
      ) : null}
    </View>
  );
}
