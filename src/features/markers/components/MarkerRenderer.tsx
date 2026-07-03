import { Marker } from 'react-leaflet';
import { useMarkers } from '../hooks/useMarkers';
import { useMarkerStore } from '../store/markerStore';
import { createCustomMarkerIcon } from './CustomMarkerIcon';
import { FeaturePopup } from '@/features/popup/components/FeaturePopup';
import { toLatLng } from '@/shared/utils/geojson.utils';
import type { PointGeometry } from '@/shared/types/geojson.types';

const MARKER_COLOR = '#2563eb';

export function MarkerRenderer() {
  const { data } = useMarkers();
  const selectedMarkerId = useMarkerStore((state) => state.selectedMarkerId);
  const selectMarker = useMarkerStore((state) => state.selectMarker);

  if (!data) return null;

  return (
    <>
      {data.features.map((feature) => {
        const geometry = feature.geometry as PointGeometry;
        const [lat, lng] = toLatLng(geometry.coordinates);
        const isSelected = selectedMarkerId === feature.id;

        return (
          <Marker
            key={feature.id}
            position={[lat, lng]}
            icon={createCustomMarkerIcon(MARKER_COLOR, isSelected)}
            eventHandlers={{
              click: () => selectMarker(feature.id),
              popupclose: () => selectMarker(null),
            }}
          >
            <FeaturePopup properties={feature.properties} lat={lat} lng={lng} />
          </Marker>
        );
      })}
    </>
  );
}
