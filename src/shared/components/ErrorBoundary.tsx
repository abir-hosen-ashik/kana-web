import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: Error, reset: () => void) => ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error:', error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (error) {
      if (this.props.fallback) return this.props.fallback(error, this.reset);
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white p-6 text-center dark:bg-slate-900">
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            The application encountered an unexpected error.
          </p>
          <p className="max-w-md text-xs text-slate-500 dark:text-slate-400">{error.message}</p>
          <button
            type="button"
            onClick={this.reset}
            className="rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
