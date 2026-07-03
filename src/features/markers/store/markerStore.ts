import { create } from 'zustand';
import type { MarkerId } from '../types/marker.types';

interface MarkerStoreState {
  selectedMarkerId: MarkerId | null;
  selectMarker: (id: MarkerId | null) => void;
}

export const useMarkerStore = create<MarkerStoreState>((set) => ({
  selectedMarkerId: null,
  selectMarker: (selectedMarkerId) => set({ selectedMarkerId }),
}));
