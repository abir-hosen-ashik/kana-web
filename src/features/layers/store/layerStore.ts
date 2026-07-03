import { create } from 'zustand';
import { LAYER_DEFINITIONS, type LayerId } from '@/shared/constants/layers.constants';
import type { LayerVisualStateMap } from '../types/layer.types';

const initialState: LayerVisualStateMap = LAYER_DEFINITIONS.reduce((acc, layer) => {
  acc[layer.id] = { visible: layer.defaultVisible, opacity: layer.defaultOpacity };
  return acc;
}, {} as LayerVisualStateMap);

interface LayerStoreState {
  layers: LayerVisualStateMap;
  toggleVisibility: (layerId: LayerId) => void;
  setOpacity: (layerId: LayerId, opacity: number) => void;
}

export const useLayerStore = create<LayerStoreState>((set) => ({
  layers: initialState,
  toggleVisibility: (layerId) =>
    set((state) => ({
      layers: {
        ...state.layers,
        [layerId]: { ...state.layers[layerId], visible: !state.layers[layerId].visible },
      },
    })),
  setOpacity: (layerId, opacity) =>
    set((state) => ({
      layers: {
        ...state.layers,
        [layerId]: { ...state.layers[layerId], opacity },
      },
    })),
}));
