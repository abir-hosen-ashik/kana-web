import type { GeoJsonGeometryType } from '@/shared/types/geojson.types';

export type DrawingTool = Extract<GeoJsonGeometryType, 'Point' | 'LineString' | 'Polygon'>;

export interface DrawingSession {
  tool: DrawingTool | null;
  isActive: boolean;
}
