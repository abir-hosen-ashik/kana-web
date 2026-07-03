export type GeoJsonGeometryType =
  | 'Point'
  | 'LineString'
  | 'Polygon'
  | 'MultiPoint'
  | 'MultiLineString'
  | 'MultiPolygon';

export interface PointGeometry {
  type: 'Point';
  coordinates: [number, number];
}

export interface LineStringGeometry {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface PolygonGeometry {
  type: 'Polygon';
  coordinates: [number, number][][];
}

export interface MultiPointGeometry {
  type: 'MultiPoint';
  coordinates: [number, number][];
}

export interface MultiLineStringGeometry {
  type: 'MultiLineString';
  coordinates: [number, number][][];
}

export interface MultiPolygonGeometry {
  type: 'MultiPolygon';
  coordinates: [number, number][][][];
}

export type GeoJsonGeometry =
  | PointGeometry
  | LineStringGeometry
  | PolygonGeometry
  | MultiPointGeometry
  | MultiLineStringGeometry
  | MultiPolygonGeometry;

export interface FeatureProperties {
  name?: string;
  category?: string;
  description?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface GeoFeature<
  TGeometry extends GeoJsonGeometry = GeoJsonGeometry,
  TProperties extends FeatureProperties = FeatureProperties,
> {
  type: 'Feature';
  id: string | number;
  geometry: TGeometry;
  properties: TProperties;
}

export interface GeoFeatureCollection<
  TGeometry extends GeoJsonGeometry = GeoJsonGeometry,
  TProperties extends FeatureProperties = FeatureProperties,
> {
  type: 'FeatureCollection';
  features: GeoFeature<TGeometry, TProperties>[];
}
