import { mockResolve } from '@/shared/api/mockAdapter';
import type { GeoFeatureCollection } from '@/shared/types/geojson.types';
import type { LayerId } from '@/shared/constants/layers.constants';
import {
  BUILDINGS_FIXTURE,
  HOSPITALS_FIXTURE,
  PLACES_FIXTURE,
  ROADS_FIXTURE,
  VILLAGES_FIXTURE,
} from './layerFixtures';

const LAYER_FIXTURES: Record<LayerId, GeoFeatureCollection> = {
  roads: ROADS_FIXTURE,
  buildings: BUILDINGS_FIXTURE,
  villages: VILLAGES_FIXTURE,
  hospitals: HOSPITALS_FIXTURE,
  places: PLACES_FIXTURE,
};

export const layerService = {
  fetchLayer(layerId: LayerId): Promise<GeoFeatureCollection> {
    // GET /api/map/{roads|buildings|villages|hospitals|places}
    return mockResolve(LAYER_FIXTURES[layerId]);
  },
};
