import { bbox, center } from '@turf/turf';
import type { GeoFeature, GeoFeatureCollection, GeoJsonGeometry } from '@/shared/types/geojson.types';

export function getFeatureCollectionBounds(
  collection: GeoFeatureCollection,
): [[number, number], [number, number]] | null {
  if (collection.features.length === 0) return null;
  const [minX, minY, maxX, maxY] = bbox(collection as GeoJSON.FeatureCollection);
  return [
    [minY, minX],
    [maxY, maxX],
  ];
}

export function getFeatureCenter(feature: GeoFeature<GeoJsonGeometry>): [number, number] {
  const [lng, lat] = center(feature as GeoJSON.Feature).geometry.coordinates;
  return [lat, lng];
}

export function toLatLng(coordinates: [number, number]): [number, number] {
  const [lng, lat] = coordinates;
  return [lat, lng];
}
