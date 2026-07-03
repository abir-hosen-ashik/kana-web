import { useMapStore } from '../store/mapStore';

export function CoordinateDisplay() {
  const cursorPosition = useMapStore((state) => state.cursorPosition);

  return (
    <div className="pointer-events-none absolute bottom-2 left-2 z-[1000] rounded bg-white/90 px-2 py-1 font-mono text-xs text-slate-600 shadow dark:bg-slate-900/90 dark:text-slate-300">
      {cursorPosition
        ? `${cursorPosition.lat.toFixed(5)}, ${cursorPosition.lng.toFixed(5)}`
        : '—.—, —.—'}
    </div>
  );
}
