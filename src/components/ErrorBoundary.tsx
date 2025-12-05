import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // In production, send to error tracking service
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, errorInfo);
    }
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
          <div className="max-w-md w-full backdrop-blur-xl bg-red-500/10 border border-red-500/30 rounded-2xl p-6
                        shadow-[0_8px_32px_rgba(239,68,68,0.3)]">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-red-400 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" size={32} />
              <h1 className="text-2xl font-bold text-red-400">Fatal Error</h1>
            </div>
            <p className="text-gray-200 mb-4">
              The application encountered an unexpected error and cannot continue.
            </p>
            <pre className="backdrop-blur-xl bg-black/30 p-3 rounded-xl text-xs text-red-300 overflow-auto border border-white/10">
              {this.state.error?.message || 'Unknown error'}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 w-full backdrop-blur-xl bg-red-500/80 hover:bg-red-500 text-white py-2 rounded-xl transition-all duration-300
                       shadow-[0_8px_32px_rgba(239,68,68,0.3)] border border-red-500/20"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
