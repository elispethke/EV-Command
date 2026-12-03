import React from 'react';
import { Controller, FieldValues } from 'react-hook-form';
import { TextInput, View } from 'react-native';
import { Texto } from '@/shared/components/AppText';
import { translate, useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/theme';
import { CampoFormularioProps } from './CampoFormulario.tipos';
import { styles } from './CampoFormulario.estilos';

// Campo controlado por React Hook Form: o input não re-renderiza o formulário inteiro a cada tecla.
export function CampoFormulario<T extends FieldValues>({ control, name, label, error, ...input }: CampoFormularioProps<T>) {
  useTranslation(); // reassina ao trocar de idioma, para o erro traduzido acompanhar
  return (
    <View style={styles.wrap}>
      <Texto variant="callout" color="textSecondary">
        {label}
      </Texto>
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
        <Texto variant="caption" color="primary">
          {translate(error)}
        </Texto>
      ) : null}
    </View>
  );
}
