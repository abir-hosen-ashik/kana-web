import { mockResolve } from '@/shared/api/mockAdapter';
import type { GeoFeature, GeoJsonGeometry } from '@/shared/types/geojson.types';
import {
  BUILDINGS_FIXTURE,
  HOSPITALS_FIXTURE,
  PLACES_FIXTURE,
  MARKERS_FIXTURE,
  VILLAGES_FIXTURE,
} from '@/features/layers/services/layerFixtures';

const SEARCHABLE_FEATURES: GeoFeature<GeoJsonGeometry>[] = [
  ...PLACES_FIXTURE.features,
  ...HOSPITALS_FIXTURE.features,
  ...BUILDINGS_FIXTURE.features,
  ...VILLAGES_FIXTURE.features,
  ...MARKERS_FIXTURE.features,
];

export const searchService = {
  search(query: string): Promise<GeoFeature<GeoJsonGeometry>[]> {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return mockResolve([]);

    const results = SEARCHABLE_FEATURES.filter((feature) => {
      const { name, category } = feature.properties;
      return (
        name?.toLowerCase().includes(normalized) || category?.toLowerCase().includes(normalized)
      );
    });

    return mockResolve(results, 200);
  },
};
