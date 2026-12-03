export type PowerCategory = 'fast' | 'medium' | 'slow';
export type PowerFilter = 'all' | 'fast' | 'medium';

export interface Station {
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
export interface StationWithDistance extends Station {
  km: number;
  eta: number;
}
