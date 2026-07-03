import { useMapClick } from '../hooks/useMapClick';
import { useMouseCoordinates } from '../hooks/useMouseCoordinates';

export function MapClickHandler() {
  useMapClick();
  useMouseCoordinates();
  return null;
}
