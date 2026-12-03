import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as stationsService from '@/features/stations/services/servicoEstacoes';
import { useEstacoes } from '@/features/stations/hooks/useEstacoes';
import { createQueryWrapper } from '@/shared/testing/ajudantes';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({ navigate: jest.fn() }),
}));

describe('useEstacoes', () => {
  it('começa carregando e depois entrega as estações ordenadas por distância', async () => {
    const { Wrapper } = createQueryWrapper();
    const { result } = await renderHook(() => useEstacoes(), { wrapper: Wrapper });
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    const km = result.current.visible.map(s => s.km);
    expect(km).toEqual([...km].sort((a, b) => a - b));
    expect(result.current.visible).toHaveLength(6);
  });

  it('filtra por potência e por texto da busca', async () => {
    const { Wrapper } = createQueryWrapper();
    const { result } = await renderHook(() => useEstacoes(), { wrapper: Wrapper });
    await waitFor(() => expect(result.current.visible.length).toBeGreaterThan(0));

    await act(async () => {
      result.current.setFilter('fast');
    });
    expect(result.current.visible.every(s => s.powerKw >= 150)).toBe(true);

    await act(async () => {
      result.current.setFilter('all');
      result.current.setQuery('  belém ');
    });
    expect(result.current.visible.map(s => s.name)).toEqual(['Belém Riverside']);
  });

  it('expõe o erro da requisição e permite tentar de novo', async () => {
    const spy = jest.spyOn(stationsService, 'buscarEstacoes').mockRejectedValueOnce(new Error('offline'));
    const { Wrapper } = createQueryWrapper();
    const { result } = await renderHook(() => useEstacoes(), { wrapper: Wrapper });
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.visible).toEqual([]);

    await act(async () => {
      await result.current.refetch();
    });
    await waitFor(() => expect(result.current.isError).toBe(false));
    expect(result.current.visible).toHaveLength(6);
    spy.mockRestore();
  });
});
