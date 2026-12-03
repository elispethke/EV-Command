import { useArmazenamentoConfiguracoes } from '@/features/profile/store/armazenamentoConfiguracoes';
import { useArmazenamentoIdentidade } from '@/features/authentication/store/armazenamentoIdentidade';

describe('settingsStore', () => {
  it('atualiza o veículo parcialmente, sem perder os outros campos', () => {
    useArmazenamentoConfiguracoes.getState().setVehicle({ chargeLimitPct: 80 });
    const { vehicle } = useArmazenamentoConfiguracoes.getState();
    expect(vehicle.chargeLimitPct).toBe(80);
    expect(vehicle.plate).toBe('AB-12-CD');
  });
  it('liga e desliga uma notificação', () => {
    useArmazenamentoConfiguracoes.getState().setNotification('promos', true);
    expect(useArmazenamentoConfiguracoes.getState().notifications.promos).toBe(true);
  });
  it('guarda o PIN de segurança', () => {
    useArmazenamentoConfiguracoes.getState().setSecurity('pin', '1234');
    expect(useArmazenamentoConfiguracoes.getState().security.pin).toBe('1234');
  });
});

describe('identityStore', () => {
  it('mescla o nome sem apagar o e-mail', () => {
    useArmazenamentoIdentidade.setState({ identity: { name: 'Driver', email: 'a@b.co' } });
    useArmazenamentoIdentidade.getState().setIdentity({ name: 'Elis' });
    expect(useArmazenamentoIdentidade.getState().identity).toEqual({ name: 'Elis', email: 'a@b.co' });
  });
});
