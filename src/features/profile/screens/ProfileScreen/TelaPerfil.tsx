import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Bell, Car, ChevronRight, CircleHelp, LogOut, Settings, ShieldCheck, SlidersHorizontal } from 'lucide-react-native';
import { Texto, Cartao, CabecalhoTela } from '@/shared/components';
import { estilosTela } from '@/shared/styles';
import { useTranslation } from '@/shared/i18n';
import { colors, iconSize } from '@/shared/theme';
import { NavegacaoTelaAba } from '@/shared/types';
import { useArmazenamentoIdentidade } from '@/features/authentication';
import { LinhaConfiguracao } from '@/features/profile/components/SettingsRow';
import { useSair } from '@/features/profile/hooks/useSair';
import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';
import { styles } from './TelaPerfil.estilos';

const iconProps = { size: iconSize.md, color: colors.textPrimary } as const;

export function TelaPerfil() {
  const { t } = useTranslation();
  const navigation = useNavigation<NavegacaoTelaAba>();
  const user = useArmazenamentoIdentidade(s => s.identity);
  const vehicle = useArmazenamentoConfiguracoes(s => s.vehicle);
  const confirmLogout = useSair();

  return (
    <SafeAreaView style={estilosTela.safe} edges={['top']}>
      <CabecalhoTela
        title={t('profile.title')}
        right={
          <Pressable
            onPress={() => navigation.navigate('Preferences')}
            accessibilityRole="button"
            accessibilityLabel={t('profile.preferences')}
            hitSlop={12}
          >
            <Settings size={iconSize.lg} color={colors.textPrimary} />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={() => navigation.navigate('EditProfile')}
          accessibilityRole="button"
          accessibilityLabel={t('profile.editProfile')}
        >
          <Cartao style={styles.user}>
            <View style={styles.avatar}>
              <Texto variant="title2">{user.name.charAt(0).toUpperCase()}</Texto>
            </View>
            <View style={styles.userInfo}>
              <Texto variant="headline">{user.name}</Texto>
              <Texto variant="callout" color="textSecondary">
                {user.email}
              </Texto>
            </View>
            <ChevronRight size={iconSize.md} color={colors.textSecondary} />
          </Cartao>
        </Pressable>
        <Cartao style={styles.group}>
          <LinhaConfiguracao
            icon={<Car {...iconProps} />}
            label={t('profile.myVehicle')}
            detail={vehicle.name}
            onPress={() => navigation.navigate('MyVehicle')}
          />
          <LinhaConfiguracao
            icon={<Bell {...iconProps} />}
            label={t('profile.notifications')}
            onPress={() => navigation.navigate('Notifications')}
          />
          <LinhaConfiguracao
            icon={<SlidersHorizontal {...iconProps} />}
            label={t('profile.preferences')}
            onPress={() => navigation.navigate('Preferences')}
          />
          <LinhaConfiguracao
            icon={<ShieldCheck {...iconProps} />}
            label={t('profile.security')}
            onPress={() => navigation.navigate('Security')}
          />
          <LinhaConfiguracao
            icon={<CircleHelp {...iconProps} />}
            label={t('profile.help')}
            onPress={() => navigation.navigate('Help')}
            last
          />
        </Cartao>
        <Cartao style={styles.group}>
          <LinhaConfiguracao
            icon={<LogOut size={iconSize.md} color={colors.primary} />}
            label={t('profile.logOut')}
            onPress={confirmLogout}
            destructive
            last
          />
        </Cartao>
        <Texto variant="caption" color="textSecondary" style={styles.footer}>
          {t('profile.version')}
        </Texto>
      </ScrollView>
    </SafeAreaView>
  );
}
