import { useSettingsStore } from '@/features/profile/store/settingsStore';
import { useIdentityStore } from '@/features/authentication/store/identityStore';

describe('settingsStore', () => {
  it('atualiza o veículo parcialmente, sem perder os outros campos', () => {
    useSettingsStore.getState().setVehicle({ chargeLimitPct: 80 });
    const { vehicle } = useSettingsStore.getState();
    expect(vehicle.chargeLimitPct).toBe(80);
    expect(vehicle.plate).toBe('AB-12-CD');
  });
  it('liga e desliga uma notificação', () => {
    useSettingsStore.getState().setNotification('promos', true);
    expect(useSettingsStore.getState().notifications.promos).toBe(true);
  });
  it('guarda o PIN de segurança', () => {
    useSettingsStore.getState().setSecurity('pin', '1234');
    expect(useSettingsStore.getState().security.pin).toBe('1234');
  });
});

describe('identityStore', () => {
  it('mescla o nome sem apagar o e-mail', () => {
    useIdentityStore.setState({ identity: { name: 'Driver', email: 'a@b.co' } });
    useIdentityStore.getState().setIdentity({ name: 'Elis' });
    expect(useIdentityStore.getState().identity).toEqual({ name: 'Elis', email: 'a@b.co' });
  });
});
