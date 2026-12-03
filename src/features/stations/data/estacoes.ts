import { Estacao } from '@/features/stations/types/estacoes.tipos';

// Dados SIMULADOS: nenhuma estação real é consultada. Nos próximos milestones isso vem da API.
// Posição simulada do usuário (Lisboa, Marquês de Pombal). Distância e ETA são calculados a partir dela.
export const userLocation = { latitude: 38.7253, longitude: -9.15 };

export const stations: Estacao[] = [
  {
    id: 's1',
    name: 'Saldanha Fast Hub',
    address: 'Av. da República, Lisboa',
    pricePerKwh: 0.42,
    powerKw: 150,
    available: true,
    latitude: 38.7351,
    longitude: -9.145,
  },
  {
    id: 's2',
    name: 'Rossio ChargePoint',
    address: 'Praça da Figueira, Lisboa',
    pricePerKwh: 0.38,
    powerKw: 250,
    available: true,
    latitude: 38.714,
    longitude: -9.1385,
  },
  {
    id: 's3',
    name: 'Alcântara Volt',
    address: 'Rua da Cozinha Económica, Lisboa',
    pricePerKwh: 0.35,
    powerKw: 90,
    available: false,
    latitude: 38.704,
    longitude: -9.1773,
  },
  {
    id: 's4',
    name: 'Campo Grande Green',
    address: 'Campo Grande, Lisboa',
    pricePerKwh: 0.31,
    powerKw: 50,
    available: true,
    latitude: 38.7603,
    longitude: -9.1568,
  },
  {
    id: 's5',
    name: 'Parque das Nações Ultra',
    address: 'Alameda dos Oceanos, Lisboa',
    pricePerKwh: 0.45,
    powerKw: 350,
    available: true,
    latitude: 38.7676,
    longitude: -9.0943,
  },
  {
    id: 's6',
    name: 'Belém Riverside',
    address: 'Av. da Índia, Lisboa',
    pricePerKwh: 0.36,
    powerKw: 120,
    available: true,
    latitude: 38.6968,
    longitude: -9.206,
  },
];
