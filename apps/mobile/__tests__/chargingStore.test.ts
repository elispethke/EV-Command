import { useChargingStore } from '@/features/charging/store/chargingStore';

const reset = (patch = {}) => useChargingStore.setState({ socPct: 78, startSocPct: 62, targetPct: 100, status: 'charging', ...patch });

describe('chargingStore', () => {
  beforeEach(() => reset());

  it('tick avança 1% enquanto carrega', () => {
    useChargingStore.getState().tick();
    expect(useChargingStore.getState().socPct).toBe(79);
  });
  it('tick não faz nada em pausa', () => {
    reset({ status: 'paused' });
    useChargingStore.getState().tick();
    expect(useChargingStore.getState().socPct).toBe(78);
  });
  it('ao atingir a meta o status vira completed e para de avançar', () => {
    reset({ socPct: 99 });
    useChargingStore.getState().tick();
    expect(useChargingStore.getState().status).toBe('completed');
    useChargingStore.getState().tick();
    expect(useChargingStore.getState().socPct).toBe(100);
  });
  it('toggle alterna entre carregando e pausado, mas não reabre uma recarga concluída', () => {
    useChargingStore.getState().toggle();
    expect(useChargingStore.getState().status).toBe('paused');
    useChargingStore.getState().toggle();
    expect(useChargingStore.getState().status).toBe('charging');
    reset({ socPct: 100, status: 'completed' });
    useChargingStore.getState().toggle();
    expect(useChargingStore.getState().status).toBe('completed');
  });
});
