import { useQuery } from '@tanstack/react-query';
import type { LayerId } from '@/shared/constants/layers.constants';
import { layerService } from '../services/layerService';

export function useLayerData(layerId: LayerId) {
  return useQuery({
    queryKey: ['layer', layerId],
    queryFn: () => layerService.fetchLayer(layerId),
    staleTime: 5 * 60 * 1000,
  });
}
