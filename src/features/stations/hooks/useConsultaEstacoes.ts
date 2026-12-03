import { useQuery } from '@tanstack/react-query';
import { buscarEstacoes, chavesEstacoes } from '@/features/stations/services/servicoEstacoes';

export const useConsultaEstacoes = () => useQuery({ queryKey: chavesEstacoes.all, queryFn: buscarEstacoes });
