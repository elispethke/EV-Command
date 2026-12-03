import { useArmazenamentoRecarga } from '@/features/charging/store/armazenamentoRecarga';

const reset = (patch = {}) =>
  useArmazenamentoRecarga.setState({ socPct: 78, startSocPct: 62, targetPct: 100, status: 'charging', ...patch });

describe('chargingStore', () => {
  beforeEach(() => reset());

  it('tick avança 1% enquanto carrega', () => {
    useArmazenamentoRecarga.getState().tick();
    expect(useArmazenamentoRecarga.getState().socPct).toBe(79);
  });
  it('tick não faz nada em pausa', () => {
    reset({ status: 'paused' });
    useArmazenamentoRecarga.getState().tick();
    expect(useArmazenamentoRecarga.getState().socPct).toBe(78);
  });
  it('ao atingir a meta o status vira completed e para de avançar', () => {
    reset({ socPct: 99 });
    useArmazenamentoRecarga.getState().tick();
    expect(useArmazenamentoRecarga.getState().status).toBe('completed');
    useArmazenamentoRecarga.getState().tick();
    expect(useArmazenamentoRecarga.getState().socPct).toBe(100);
  });
  it('toggle alterna entre carregando e pausado, mas não reabre uma recarga concluída', () => {
    useArmazenamentoRecarga.getState().toggle();
    expect(useArmazenamentoRecarga.getState().status).toBe('paused');
    useArmazenamentoRecarga.getState().toggle();
    expect(useArmazenamentoRecarga.getState().status).toBe('charging');
    reset({ socPct: 100, status: 'completed' });
    useArmazenamentoRecarga.getState().toggle();
    expect(useArmazenamentoRecarga.getState().status).toBe('completed');
  });
});
