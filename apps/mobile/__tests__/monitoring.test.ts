import * as Sentry from '@sentry/react-native';
import { initMonitoring, setMonitoringUser } from '@/shared/monitoring';

describe('monitoring', () => {
  it('não inicializa o Sentry sem DSN (testes e desenvolvimento)', () => {
    initMonitoring();
    expect(Sentry.init).not.toHaveBeenCalled();
  });
  it('associa o usuário só pelo uid e limpa ao sair', () => {
    setMonitoringUser('u1');
    expect(Sentry.setUser).toHaveBeenLastCalledWith({ id: 'u1' });
    setMonitoringUser(null);
    expect(Sentry.setUser).toHaveBeenLastCalledWith(null);
  });
});
