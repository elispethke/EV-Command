export type CategoriaPotencia = 'fast' | 'medium' | 'slow';
export type FiltroPotencia = 'all' | 'fast' | 'medium';

export interface Estacao {
  id: string;
  name: string;
  address: string;
  pricePerKwh: number;
  powerKw: number;
  available: boolean;
  latitude: number;
  longitude: number;
}

// Estação + distância e tempo de deslocamento calculados a partir da posição do usuário.
export interface EstacaoComDistancia extends Estacao {
  km: number;
  eta: number;
}
