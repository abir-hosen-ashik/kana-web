import { Popup } from 'react-leaflet';
import type { FeatureProperties } from '@/shared/types/geojson.types';

interface FeaturePopupProps {
  properties: FeatureProperties;
  lat: number;
  lng: number;
}

const KNOWN_KEYS = new Set(['name', 'category', 'description']);

export function FeaturePopup({ properties, lat, lng }: FeaturePopupProps) {
  const extraEntries = Object.entries(properties).filter(
    ([key, value]) => !KNOWN_KEYS.has(key) && value !== undefined,
  );

  return (
    <Popup>
      <div className="min-w-[180px] space-y-1 text-sm">
        <p className="font-semibold text-slate-800">{properties.name ?? 'Unnamed feature'}</p>
        {properties.category && <p className="text-xs uppercase text-slate-500">{properties.category}</p>}
        {properties.description && <p className="text-slate-600">{properties.description}</p>}
        <p className="font-mono text-xs text-slate-400">
          {lat.toFixed(5)}, {lng.toFixed(5)}
        </p>
        {extraEntries.length > 0 && (
          <dl className="grid grid-cols-2 gap-x-2 gap-y-0.5 border-t border-slate-200 pt-1 text-xs text-slate-500">
            {extraEntries.map(([key, value]) => (
              <div key={key} className="contents">
                <dt className="font-medium">{key}</dt>
                <dd>{String(value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Popup>
  );
}
