import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { colors, radius, sizes, spacing } from '../theme';
import { AppText } from './AppText';

interface FormFieldProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  error?: string;
}

// Campo controlado por React Hook Form: o input não re-renderiza o formulário inteiro a cada tecla.
export function FormField<T extends FieldValues>({ control, name, label, error, ...input }: FormFieldProps<T>) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="callout" color="textSecondary">{label}</AppText>
      <Controller control={control} name={name} render={({ field }) => (
        <TextInput {...input} value={field.value as string} onChangeText={field.onChange} onBlur={field.onBlur} accessibilityLabel={label}
          placeholderTextColor={colors.textSecondary} style={[styles.input, !!error && styles.invalid]} />
      )} />
      {error ? <AppText variant="caption" color="primary">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { height: sizes.inputHeight + 6, borderRadius: radius.md, backgroundColor: colors.background, color: colors.textPrimary, paddingHorizontal: spacing.md, fontSize: 15 },
  invalid: { borderWidth: 1, borderColor: colors.primary },
});
