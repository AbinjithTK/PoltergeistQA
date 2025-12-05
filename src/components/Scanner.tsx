import React, { useState } from 'react';
import { Zap, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ScannerProps {
  onScan: (url: string) => void;
  isScanning: boolean;
}

export const Scanner: React.FC<ScannerProps> = ({ onScan, isScanning }) => {
  const [url, setUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setError('');

    try {
      if (!url.trim()) {
        setError('Please enter a URL');
        return;
      }

      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        setError('URL must start with http:// or https://');
        return;
      }

      onScan(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid URL');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-8 py-16">
      <div className="text-center mb-16">
        <motion.h2
          className="text-6xl md:text-7xl font-extrabold text-ghost-green mb-6 relative"
          animate={{
            textShadow: [
              '0 0 10px #00ff41',
              '2px 2px 0px #ff0000, -2px -2px 0px #00ffff',
              '0 0 10px #00ff41',
              '-2px 2px 0px #ff00ff, 2px -2px 0px #ffff00',
              '0 0 10px #00ff41',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          Summon the Chaos
        </motion.h2>
        <p className="text-gray-300 text-xl md:text-2xl mt-6">
          Enter your target URL and unleash automated chaos testing
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            disabled={isScanning}
            className="w-full px-8 py-6 backdrop-blur-2xl bg-black/80 border-2 border-white/30 rounded-3xl 
                     text-white text-2xl placeholder-gray-400 focus:outline-none focus:border-ghost-green/70
                     focus:bg-black/90 focus:shadow-[0_0_40px_rgba(0,255,65,0.4)] transition-all duration-300
                     disabled:opacity-50 disabled:cursor-not-allowed
                     shadow-[inset_0_2px_4px_rgba(255,255,255,0.1)]"
          />
          {error && (
            <p className="mt-4 text-red-300 text-lg backdrop-blur-sm bg-red-500/20 px-6 py-3 rounded-2xl border-2 border-red-500/40">{error}</p>
          )}
        </div>

        <motion.button
          type="submit"
          disabled={isScanning}
          className="w-full backdrop-blur-xl bg-ghost-green/95 hover:bg-ghost-green text-black font-extrabold 
                   py-6 px-12 rounded-3xl transition-all duration-300 flex items-center justify-center gap-4
                   disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden text-2xl
                   shadow-[0_12px_40px_rgba(0,255,65,0.5)] hover:shadow-[0_16px_60px_rgba(0,255,65,0.7)]
                   border-2 border-ghost-green/40 hover:scale-105 active:scale-95"
          animate={
            !isScanning
              ? {
                  boxShadow: [
                    '0 8px 32px rgba(0, 255, 65, 0.3)',
                    '0 8px 48px rgba(0, 255, 65, 0.6)',
                    '0 8px 32px rgba(0, 255, 65, 0.3)',
                  ],
                }
              : {}
          }
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {isScanning ? (
            <>
              <Loader2 className="animate-spin" size={32} />
              Scanning...
            </>
          ) : (
            <>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <Zap size={32} />
              </motion.div>
              Summon Chaos
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
};
