import React from 'react';
import type { ChaosReport } from '../types';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReportCardProps {
  report: ChaosReport;
  onReset: () => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({ report, onReset }) => {
  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 80) return 'Stable';
    if (score >= 50) return 'Unstable';
    return 'Critical';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-8 py-12"
    >
      <div className="backdrop-blur-2xl bg-black/80 border-2 border-white/20 rounded-3xl p-12 mb-8 
                    shadow-[0_12px_48px_rgba(0,0,0,0.7)]">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-extrabold text-ghost-green mb-6 drop-shadow-[0_0_20px_rgba(0,255,65,0.5)]">
            Chaos Report
          </h2>
          <p className="text-gray-300 text-xl md:text-2xl">
            Scan completed at {new Date(report.timestamp).toLocaleString()}
          </p>
        </div>

        <div className="flex items-center justify-center mb-12">
          <div className="relative">
            <svg className="w-48 h-48 md:w-56 md:h-56 transform -rotate-90">
              <circle
                cx="112"
                cy="112"
                r="100"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-gray-800"
              />
              <circle
                cx="112"
                cy="112"
                r="100"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 100}`}
                strokeDashoffset={`${2 * Math.PI * 100 * (1 - report.score / 100)}`}
                className={getScoreColor(report.score)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-6xl md:text-7xl font-extrabold ${getScoreColor(report.score)}`}>
                {report.score}
              </span>
              <span className="text-lg md:text-xl text-gray-400 mt-2">{getScoreLabel(report.score)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-ghost-green mb-6 drop-shadow-[0_0_15px_rgba(0,255,65,0.4)]">
            Hauntings Detected
          </h3>
          {report.logs.map((log, index) => {
            const isPassed = log.includes('✓');
            const severity = log.match(/\[(.*?)\]/)?.[1] || 'UNKNOWN';
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-5 p-6 backdrop-blur-2xl bg-black/60 rounded-2xl border-2 border-white/20
                         shadow-[inset_0_2px_4px_rgba(255,255,255,0.1)] hover:bg-black/70 transition-all"
              >
                {isPassed ? (
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={28} />
                ) : severity === 'HIGH' ? (
                  <XCircle className="text-red-500 flex-shrink-0 mt-1" size={28} />
                ) : (
                  <AlertTriangle className="text-yellow-500 flex-shrink-0 mt-1" size={28} />
                )}
                <span className="text-lg md:text-xl text-gray-100 leading-relaxed">{log}</span>
              </motion.div>
            );
          })}
        </div>

        <button
          onClick={onReset}
          className="w-full backdrop-blur-xl bg-ghost-green/95 hover:bg-ghost-green text-black font-extrabold 
                   py-6 px-12 rounded-3xl transition-all duration-300 text-2xl
                   shadow-[0_12px_40px_rgba(0,255,65,0.5)] hover:shadow-[0_16px_60px_rgba(0,255,65,0.7)]
                   border-2 border-ghost-green/40 hover:scale-105 active:scale-95"
        >
          Run Another Scan
        </button>
      </div>
    </motion.div>
  );
};
