import { useSearch } from '../hooks/useSearch';
import { useMapStore } from '@/features/map/store/mapStore';
import { toLatLng } from '@/shared/utils/geojson.utils';
import { LoadingState } from '@/shared/components/LoadingState';
import { ErrorState } from '@/shared/components/ErrorState';
import { EmptyState } from '@/shared/components/EmptyState';
import type { PointGeometry } from '@/shared/types/geojson.types';

export function SearchResults() {
  const { data, isLoading, isError, refetch, debouncedQuery } = useSearch();
  const setView = useMapStore((state) => state.setView);
  const selectFeature = useMapStore((state) => state.selectFeature);

  if (!debouncedQuery.trim()) return null;
  if (isLoading) return <LoadingState label="Searching…" />;
  if (isError) return <ErrorState message="Search failed." onRetry={() => refetch()} />;
  if (!data || data.length === 0) return <EmptyState message="No matching places." />;

  return (
    <ul className="mt-2 space-y-1">
      {data.map((feature) => {
        const [lat, lng] =
          feature.geometry.type === 'Point'
            ? toLatLng((feature.geometry as PointGeometry).coordinates)
            : [null, null];

        return (
          <li key={feature.id}>
            <button
              type="button"
              onClick={() => {
                if (lat !== null && lng !== null) setView([lat, lng], 12);
                selectFeature({ feature, layerId: 'search' });
              }}
              className="w-full rounded-md px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span className="block font-medium">{feature.properties.name}</span>
              {feature.properties.category && (
                <span className="block text-xs text-slate-400">{feature.properties.category}</span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
