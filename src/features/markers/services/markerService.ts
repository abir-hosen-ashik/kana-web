import { mockResolve } from '@/shared/api/mockAdapter';
import type { GeoFeatureCollection } from '@/shared/types/geojson.types';
import { MARKERS_FIXTURE } from '@/features/layers/services/layerFixtures';

export const markerService = {
  fetchMarkers(): Promise<GeoFeatureCollection> {
    // GET /api/map/markers
    return mockResolve(MARKERS_FIXTURE);
  },
};
