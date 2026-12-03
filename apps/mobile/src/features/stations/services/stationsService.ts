import { mockRequest } from '@/services/api';
import { stations } from '@/features/stations/data/stations';
import { StationWithDistance } from '@/features/stations/types/stations.types';
import { withDistance } from '@/features/stations/utils/stationFilters';

export const stationKeys = { all: ['stations'] as const };

// Hoje lê os dados simulados; com uma API real, só o corpo desta função muda.
export const fetchStations = (): Promise<StationWithDistance[]> => mockRequest(() => stations.map(withDistance));
