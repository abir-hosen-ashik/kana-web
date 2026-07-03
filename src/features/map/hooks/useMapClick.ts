import { useMapEvent } from 'react-leaflet';
import { useMapStore } from '../store/mapStore';

export function useMapClick() {
  const selectFeature = useMapStore((state) => state.selectFeature);

  useMapEvent('click', () => {
    selectFeature(null);
  });
}
