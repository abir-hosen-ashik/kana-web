import type { GeoFeatureCollection, LineStringGeometry, PolygonGeometry } from '@/shared/types/geojson.types';

export const ROADS_FIXTURE: GeoFeatureCollection<LineStringGeometry> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'road-1',
      properties: { name: 'N1 Highway', category: 'highway', description: 'Dhaka - Chattogram highway' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [90.4125, 23.7104],
          [90.7, 23.4],
          [91.1, 23.0],
          [91.8, 22.35],
        ],
      },
    },
    {
      type: 'Feature',
      id: 'road-2',
      properties: { name: 'N4 Highway', category: 'highway', description: 'Dhaka - Mymensingh highway' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [90.4125, 23.7104],
          [90.42, 24.1],
          [90.4, 24.75],
        ],
      },
    },
  ],
};

export const BUILDINGS_FIXTURE: GeoFeatureCollection<PolygonGeometry> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'building-1',
      properties: { name: 'National Parliament House', category: 'government', description: 'Jatiyo Sangsad Bhaban' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [90.378, 23.762],
            [90.381, 23.762],
            [90.381, 23.765],
            [90.378, 23.765],
            [90.378, 23.762],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      id: 'building-2',
      properties: { name: 'Ahsan Manzil', category: 'landmark', description: 'Historic pink palace in Old Dhaka' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [90.406, 23.708],
            [90.408, 23.708],
            [90.408, 23.71],
            [90.406, 23.71],
            [90.406, 23.708],
          ],
        ],
      },
    },
  ],
};

export const VILLAGES_FIXTURE: GeoFeatureCollection<PolygonGeometry> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'village-1',
      properties: { name: 'Sonargaon', category: 'village', description: 'Historic village near Dhaka' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [90.6, 23.64],
            [90.63, 23.64],
            [90.63, 23.67],
            [90.6, 23.67],
            [90.6, 23.64],
          ],
        ],
      },
    },
  ],
};

export const HOSPITALS_FIXTURE: GeoFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'hospital-1',
      properties: {
        name: 'Dhaka Medical College Hospital',
        category: 'hospital',
        description: 'Major public hospital in Dhaka',
      },
      geometry: { type: 'Point', coordinates: [90.3976, 23.7264] },
    },
    {
      type: 'Feature',
      id: 'hospital-2',
      properties: {
        name: 'Chittagong Medical College Hospital',
        category: 'hospital',
        description: 'Major public hospital in Chattogram',
      },
      geometry: { type: 'Point', coordinates: [91.8206, 22.3569] },
    },
  ],
};

export const PLACES_FIXTURE: GeoFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'place-1',
      properties: { name: 'Dhaka', category: 'city', description: 'Capital of Bangladesh' },
      geometry: { type: 'Point', coordinates: [90.4125, 23.8103] },
    },
    {
      type: 'Feature',
      id: 'place-2',
      properties: { name: 'Chattogram', category: 'city', description: 'Major port city' },
      geometry: { type: 'Point', coordinates: [91.8317, 22.3569] },
    },
    {
      type: 'Feature',
      id: 'place-3',
      properties: { name: "Cox's Bazar", category: 'city', description: "World's longest natural sea beach" },
      geometry: { type: 'Point', coordinates: [91.9882, 21.4272] },
    },
    {
      type: 'Feature',
      id: 'place-4',
      properties: { name: 'Sylhet', category: 'city', description: 'Known for tea gardens' },
      geometry: { type: 'Point', coordinates: [91.8687, 24.8949] },
    },
  ],
};

export const MARKERS_FIXTURE: GeoFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'marker-1',
      properties: { name: 'Lalbagh Fort', category: 'landmark', description: 'Incomplete 17th century Mughal fort' },
      geometry: { type: 'Point', coordinates: [90.3883, 23.7189] },
    },
    {
      type: 'Feature',
      id: 'marker-2',
      properties: { name: 'Sundarbans Entry Point', category: 'nature', description: 'Gateway to the mangrove forest' },
      geometry: { type: 'Point', coordinates: [89.18, 22.16] },
    },
    {
      type: 'Feature',
      id: 'marker-3',
      properties: { name: 'Srimangal', category: 'tourism', description: 'Tea capital of Bangladesh' },
      geometry: { type: 'Point', coordinates: [91.7296, 24.3065] },
    },
  ],
};
