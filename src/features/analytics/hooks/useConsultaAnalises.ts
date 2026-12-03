import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { chavesAnalises, buscarAnalises } from '@/features/analytics/services/servicoAnalises';
import { Metrica, Periodo } from '@/features/analytics/types/analises.tipos';

// keepPreviousData: ao trocar o filtro o gráfico anterior fica na tela até o novo chegar,
// então a transição animada entre curvas continua suave (sem piscar um loading).
export const useConsultaAnalises = (metric: Metrica, period: Periodo) =>
  useQuery({
    queryKey: chavesAnalises.detail(metric, period),
    queryFn: () => buscarAnalises(metric, period),
    placeholderData: keepPreviousData,
  });
