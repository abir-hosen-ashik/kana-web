import { useQuery } from '@tanstack/react-query';
import { markerService } from '../services/markerService';

export function useMarkers() {
  return useQuery({
    queryKey: ['markers'],
    queryFn: markerService.fetchMarkers,
    staleTime: 5 * 60 * 1000,
  });
}
