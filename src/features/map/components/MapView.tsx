import { MapContainer, TileLayer } from 'react-leaflet';
import type { ReactNode } from 'react';
import 'leaflet/dist/leaflet.css';
import {
  BANGLADESH_CENTER,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  OSM_TILE_ATTRIBUTION,
  OSM_TILE_URL,
} from '../utils/mapConfig';
import { MapClickHandler } from './MapClickHandler';
import { ScaleControlWrapper } from './ScaleControlWrapper';
import { CoordinateDisplay } from './CoordinateDisplay';
import { MapViewSync } from './MapViewSync';

interface MapViewProps {
  children?: ReactNode;
}

export function MapView({ children }: MapViewProps) {
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={BANGLADESH_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer url={OSM_TILE_URL} attribution={OSM_TILE_ATTRIBUTION} />
        <MapClickHandler />
        <MapViewSync />
        <ScaleControlWrapper />
        {children}
      </MapContainer>
      <CoordinateDisplay />
    </div>
  );
}
