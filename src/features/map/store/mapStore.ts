import { create } from 'zustand';
import { BANGLADESH_CENTER, DEFAULT_ZOOM } from '../utils/mapConfig';
import type { MapClickInfo, SelectedFeatureInfo } from '../types/map.types';

interface MapState {
  center: [number, number];
  zoom: number;
  cursorPosition: MapClickInfo | null;
  selectedFeature: SelectedFeatureInfo | null;
  setView: (center: [number, number], zoom: number) => void;
  setCursorPosition: (position: MapClickInfo | null) => void;
  selectFeature: (selection: SelectedFeatureInfo | null) => void;
}

export const useMapStore = create<MapState>((set) => ({
  center: BANGLADESH_CENTER,
  zoom: DEFAULT_ZOOM,
  cursorPosition: null,
  selectedFeature: null,
  setView: (center, zoom) => set({ center, zoom }),
  setCursorPosition: (cursorPosition) => set({ cursorPosition }),
  selectFeature: (selectedFeature) => set({ selectedFeature }),
}));
