import { EstacaoComDistancia } from '@/features/stations/types/estacoes.tipos';

export interface LinhaEstacaoProps {
  station: EstacaoComDistancia;
  selected: boolean;
  onPress: (id: string) => void;
  onNavigate: () => void;
}
