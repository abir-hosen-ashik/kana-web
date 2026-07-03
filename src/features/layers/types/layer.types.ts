import type { LayerId } from '@/shared/constants/layers.constants';

export interface LayerVisualState {
  visible: boolean;
  opacity: number;
}

export type LayerVisualStateMap = Record<LayerId, LayerVisualState>;
