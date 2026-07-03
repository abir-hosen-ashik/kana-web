import type { ReactNode } from 'react';
import { Toolbar } from '@/shared/components/Toolbar';
import { CollapsiblePanel } from '@/shared/components/CollapsiblePanel';
import { SearchBar } from '@/features/search/components/SearchBar';
import { SearchResults } from '@/features/search/components/SearchResults';
import { LayerControlPanel } from '@/features/layers/components/LayerControlPanel';

interface MapLayoutProps {
  children: ReactNode;
}

export function MapLayout({ children }: MapLayoutProps) {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-100 dark:bg-slate-950">
      <Toolbar>
        <h1 className="text-sm font-semibold text-slate-800 dark:text-slate-100">GIS Map</h1>
        <div className="ml-4 max-w-md flex-1">
          <SearchBar />
        </div>
      </Toolbar>
      <div className="flex min-h-0 flex-1">
        <CollapsiblePanel title="Layers & Search">
          <SearchResults />
          <div className="mt-3">
            <h2 className="mb-2 text-xs font-semibold uppercase text-slate-400">Layers</h2>
            <LayerControlPanel />
          </div>
        </CollapsiblePanel>
        <main className="relative min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
