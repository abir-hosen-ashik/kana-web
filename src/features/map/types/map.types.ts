import type { GeoFeature, GeoJsonGeometry } from '@/shared/types/geojson.types';

export interface MapClickInfo {
  lat: number;
  lng: number;
}

export interface SelectedFeatureInfo {
  feature: GeoFeature<GeoJsonGeometry>;
  layerId: string;
}
