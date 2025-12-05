import React, { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { Scanner } from './components/Scanner';
import { LoadingState } from './components/LoadingState';
import { ReportCard } from './components/ReportCard';
import { runChaos } from './engine/chaos-script';
import type { ChaosReport } from './types';

type AppState = 'idle' | 'scanning' | 'complete';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('idle');
  const [report, setReport] = useState<ChaosReport | null>(null);
  const [error, setError] = useState<string>('');

  const handleScan = async (url: string): Promise<void> => {
    try {
      setState('scanning');
      setError('');
      
      const result = await runChaos(url);
      
      setReport(result);
      setState('complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scan failed');
      setState('idle');
    }
  };

  const handleReset = (): void => {
    setState('idle');
    setReport(null);
    setError('');
  };

  return (
    <ErrorBoundary>
      <Layout>
        {error && (
          <div className="max-w-3xl mx-auto mb-12 p-8 backdrop-blur-2xl bg-red-500/20 border-2 border-red-500/40 rounded-3xl
                        shadow-[0_12px_40px_rgba(239,68,68,0.4)]">
            <p className="text-red-200 text-xl md:text-2xl font-semibold">{error}</p>
          </div>
        )}

        {state === 'idle' && (
          <Scanner onScan={handleScan} isScanning={false} />
        )}

        {state === 'scanning' && <LoadingState />}

        {state === 'complete' && report && (
          <ReportCard report={report} onReset={handleReset} />
        )}
      </Layout>
    </ErrorBoundary>
  );
};

export default App;
