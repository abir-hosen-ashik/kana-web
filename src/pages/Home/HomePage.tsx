import { MapLayout } from '@/layouts/MapLayout';
import { MapView } from '@/features/map/components/MapView';
import { MarkerRenderer } from '@/features/markers/components/MarkerRenderer';
import { GeoJsonLayer } from '@/features/layers/components/GeoJsonLayer';
import { LAYER_DEFINITIONS } from '@/shared/constants/layers.constants';

export function HomePage() {
  return (
    <MapLayout>
      <MapView>
        {LAYER_DEFINITIONS.map((definition) => (
          <GeoJsonLayer key={definition.id} definition={definition} />
        ))}
        <MarkerRenderer />
      </MapView>
    </MapLayout>
  );
}
