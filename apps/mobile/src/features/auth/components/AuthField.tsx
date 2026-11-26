import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Eye, EyeOff, Lock, LucideIcon, Mail, User } from 'lucide-react-native';
import { AppText } from '../../../components/AppText';
import { colors, iconSize, radius, sizes, spacing } from '../../../theme';

// Nos testes E2E o iOS não pode abrir 'Usar Senha Forte' / autopreenchimento por cima do teclado.
const E2E = process.env.EV_EMULATOR === '1';

const ICONS: Record<'user' | 'mail' | 'lock', LucideIcon> = { user: User, mail: Mail, lock: Lock };

interface AuthFieldProps<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  icon: 'user' | 'mail' | 'lock';
  error?: string;
  secure?: boolean; // campo de senha com olho mostrar/ocultar
}

export function AuthField<T extends FieldValues>({ control, name, label, icon, error, secure, ...input }: AuthFieldProps<T>) {
  const [hidden, setHidden] = useState(!!secure);
  const focus = useSharedValue(0);
  const Icon = ICONS[icon];
  const boxStyle = useAnimatedStyle(() => ({ borderColor: interpolateColor(focus.value, [0, 1], [colors.fieldBorder, colors.primary]) }));
  return (
    <View style={{ gap: spacing.xs }}>
      <Animated.View style={[styles.box, boxStyle, !!error && styles.invalid]}>
        <Icon size={iconSize.md} color={colors.textSecondary} />
        <Controller control={control} name={name} render={({ field }) => (
          <TextInput {...input} textContentType={E2E ? 'oneTimeCode' : input.textContentType} autoComplete={E2E ? 'off' : input.autoComplete} value={field.value as string} onChangeText={field.onChange}
            onBlur={() => { field.onBlur(); focus.value = withTiming(0, { duration: 180 }); }} onFocus={() => { focus.value = withTiming(1, { duration: 180 }); }}
            placeholder={label} placeholderTextColor={colors.textSecondary} accessibilityLabel={label} secureTextEntry={hidden} style={styles.input} />
        )} />
        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={12} accessibilityRole="button" accessibilityLabel={hidden ? 'Show password' : 'Hide password'}>
            {hidden ? <Eye size={iconSize.md} color={colors.textSecondary} /> : <EyeOff size={iconSize.md} color={colors.textSecondary} />}
          </Pressable>
        )}
      </Animated.View>
      {error ? <AppText variant="caption" style={styles.error}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: sizes.inputHeight + 10, borderRadius: radius.md, backgroundColor: colors.fieldBg, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  invalid: { borderColor: colors.error },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15, padding: 0 },
  error: { color: colors.error, marginLeft: spacing.xs },
});
