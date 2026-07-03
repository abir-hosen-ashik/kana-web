import { useState, type ReactNode } from 'react';

interface CollapsiblePanelProps {
  title: string;
  children: ReactNode;
  defaultCollapsed?: boolean;
}

export function CollapsiblePanel({ title, children, defaultCollapsed = false }: CollapsiblePanelProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <aside
      className={`z-[1000] flex shrink-0 flex-col border-r border-slate-200 bg-white transition-all dark:border-slate-800 dark:bg-slate-900 ${
        collapsed ? 'w-10' : 'w-72'
      }`}
    >
      <div className="flex h-10 items-center justify-between border-b border-slate-200 px-2 dark:border-slate-800">
        {!collapsed && (
          <span className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
            {title}
          </span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand panel' : 'Collapse panel'}
          className="ml-auto flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>
      {!collapsed && <div className="flex-1 overflow-y-auto p-3">{children}</div>}
    </aside>
  );
}
