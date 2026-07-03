interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = 'No results found.' }: EmptyStateProps) {
  return <div className="p-4 text-sm text-slate-500 dark:text-slate-400">{message}</div>;
}
