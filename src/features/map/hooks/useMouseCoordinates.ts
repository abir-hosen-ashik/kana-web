import { useMapEvent } from 'react-leaflet';
import { useMapStore } from '../store/mapStore';

export function useMouseCoordinates() {
  const setCursorPosition = useMapStore((state) => state.setCursorPosition);

  useMapEvent('mousemove', (event) => {
    setCursorPosition({ lat: event.latlng.lat, lng: event.latlng.lng });
  });

  useMapEvent('mouseout', () => {
    setCursorPosition(null);
  });
}
