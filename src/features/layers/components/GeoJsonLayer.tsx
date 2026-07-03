import { GeoJSON as GeoJsonComponent } from 'react-leaflet';
import type { PathOptions } from 'leaflet';
import type { LayerId, LayerDefinition } from '@/shared/constants/layers.constants';
import { useLayerStore } from '../store/layerStore';
import { useLayerData } from '../hooks/useLayers';

interface GeoJsonLayerProps {
  definition: LayerDefinition;
}

export function GeoJsonLayer({ definition }: GeoJsonLayerProps) {
  const layerId: LayerId = definition.id;
  const visualState = useLayerStore((state) => state.layers[layerId]);
  const { data } = useLayerData(layerId);

  if (!visualState.visible || !data || data.features.length === 0) return null;

  const style: PathOptions = {
    color: definition.color,
    weight: 2,
    fillColor: definition.color,
    fillOpacity: visualState.opacity * 0.4,
    opacity: visualState.opacity,
  };

  return (
    <GeoJsonComponent
      key={`${layerId}-${visualState.opacity}`}
      data={data as unknown as GeoJSON.FeatureCollection}
      style={style}
    />
  );
}
