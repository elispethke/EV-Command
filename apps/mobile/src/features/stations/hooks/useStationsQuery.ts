import { useQuery } from '@tanstack/react-query';
import { fetchStations, stationKeys } from '@/features/stations/services/stationsService';

export const useStationsQuery = () => useQuery({ queryKey: stationKeys.all, queryFn: fetchStations });
