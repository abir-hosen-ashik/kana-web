import L from 'leaflet';

export function createCustomMarkerIcon(color: string, selected: boolean): L.DivIcon {
  const size = selected ? 30 : 24;
  return L.divIcon({
    className: 'custom-marker-icon',
    html: `<span style="
      display:block;
      width:${size}px;
      height:${size}px;
      border-radius:50% 50% 50% 0;
      background:${color};
      transform:rotate(-45deg);
      border:2px solid white;
      box-shadow:0 1px 3px rgba(0,0,0,0.4);
    "></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
  });
}
