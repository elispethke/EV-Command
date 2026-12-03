import React from 'react';
import { Controller, FieldValues } from 'react-hook-form';
import { TextInput, View } from 'react-native';
import { AppText } from '@/shared/components/AppText';
import { translate, useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { FormFieldProps } from './FormField.types';
import { styles } from './FormField.styles';

// Campo controlado por React Hook Form: o input não re-renderiza o formulário inteiro a cada tecla.
export function FormField<T extends FieldValues>({ control, name, label, error, ...input }: FormFieldProps<T>) {
  useTranslation(); // reassina ao trocar de idioma, para o erro traduzido acompanhar
  return (
    <View style={styles.wrap}>
      <AppText variant="callout" color="textSecondary">
        {label}
      </AppText>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <TextInput
            {...input}
            value={field.value as string}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            accessibilityLabel={label}
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, !!error && styles.invalid]}
          />
        )}
      />
      {error ? (
        <AppText variant="caption" color="primary">
          {translate(error)}
        </AppText>
      ) : null}
    </View>
  );
}
