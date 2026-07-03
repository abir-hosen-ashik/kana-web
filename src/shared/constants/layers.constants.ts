export type LayerId = 'roads' | 'buildings' | 'places' | 'hospitals' | 'villages';

export interface LayerDefinition {
  id: LayerId;
  label: string;
  color: string;
  defaultVisible: boolean;
  defaultOpacity: number;
}

export const LAYER_DEFINITIONS: LayerDefinition[] = [
  { id: 'roads', label: 'Roads', color: '#f97316', defaultVisible: true, defaultOpacity: 1 },
  {
    id: 'buildings',
    label: 'Buildings',
    color: '#6b7280',
    defaultVisible: true,
    defaultOpacity: 0.6,
  },
  { id: 'villages', label: 'Villages', color: '#22c55e', defaultVisible: false, defaultOpacity: 0.4 },
  { id: 'hospitals', label: 'Hospitals', color: '#ef4444', defaultVisible: true, defaultOpacity: 1 },
  { id: 'places', label: 'Places', color: '#3b82f6', defaultVisible: true, defaultOpacity: 1 },
];
