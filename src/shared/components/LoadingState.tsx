interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex items-center gap-2 p-4 text-sm text-slate-500 dark:text-slate-400">
      <span
        className="h-3 w-3 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600 dark:border-slate-600 dark:border-t-slate-300"
        aria-hidden
      />
      <span>{label}</span>
    </div>
  );
}
