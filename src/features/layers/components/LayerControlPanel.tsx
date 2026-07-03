import { LAYER_DEFINITIONS } from '@/shared/constants/layers.constants';
import { useLayerStore } from '../store/layerStore';
import { useLayerData } from '../hooks/useLayers';
import type { LayerDefinition } from '@/shared/constants/layers.constants';

function LayerControlRow({ definition }: { definition: LayerDefinition }) {
  const visualState = useLayerStore((state) => state.layers[definition.id]);
  const toggleVisibility = useLayerStore((state) => state.toggleVisibility);
  const setOpacity = useLayerStore((state) => state.setOpacity);
  const { isLoading, isError, refetch } = useLayerData(definition.id);

  return (
    <div className="space-y-1.5 rounded-md border border-slate-200 p-2 dark:border-slate-800">
      <div className="flex items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
          <input
            type="checkbox"
            checked={visualState.visible}
            onChange={() => toggleVisibility(definition.id)}
            className="h-3.5 w-3.5"
          />
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: definition.color }}
            aria-hidden
          />
          {definition.label}
        </label>
        {isLoading && <span className="text-xs text-slate-400">loading…</span>}
        {isError && (
          <button
            type="button"
            onClick={() => refetch()}
            className="text-xs font-medium text-red-600 hover:underline dark:text-red-400"
          >
            retry
          </button>
        )}
      </div>
      {visualState.visible && (
        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={visualState.opacity}
          onChange={(event) => setOpacity(definition.id, Number(event.target.value))}
          className="w-full"
          aria-label={`${definition.label} opacity`}
        />
      )}
    </div>
  );
}

export function LayerControlPanel() {
  return (
    <div className="space-y-2">
      {LAYER_DEFINITIONS.map((definition) => (
        <LayerControlRow key={definition.id} definition={definition} />
      ))}
    </div>
  );
}
