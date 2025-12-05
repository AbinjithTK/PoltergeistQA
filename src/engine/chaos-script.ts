import type { ChaosReport, Haunting } from '../types';

const generateMockHauntings = (): Haunting[] => {
  const tests = [
    { name: 'Memory Leak Detection', severity: 'high' as const },
    { name: 'Rapid Click Stress Test', severity: 'medium' as const },
    { name: 'Network Throttling', severity: 'medium' as const },
    { name: 'DOM Mutation Chaos', severity: 'high' as const },
    { name: 'CSS Animation Overload', severity: 'low' as const },
    { name: 'LocalStorage Corruption', severity: 'medium' as const },
    { name: 'Zombie Event Listeners', severity: 'high' as const },
    { name: 'Race Condition Trigger', severity: 'high' as const },
  ];

  return tests.map((test, index) => ({
    id: `haunting-${index}`,
    name: test.name,
    passed: Math.random() > 0.3,
    severity: test.severity,
    message: Math.random() > 0.3 
      ? '✓ No anomalies detected' 
      : '✗ Instability detected',
  }));
};

export const runChaos = async (url: string): Promise<ChaosReport> => {
  try {
    if (!url || url.trim().length === 0) {
      throw new Error('URL cannot be empty');
    }

    await new Promise(resolve => setTimeout(resolve, 3000));

    const hauntings = generateMockHauntings();
    const passedTests = hauntings.filter(h => h.passed).length;
    const score = Math.round((passedTests / hauntings.length) * 100);

    const logs = hauntings.map(h => 
      `[${h.severity.toUpperCase()}] ${h.name}: ${h.message}`
    );

    return {
      score,
      logs,
      screenshotUrl: 'https://via.placeholder.com/800x600/0a0a0a/00ff41?text=Chaos+Scan+Complete',
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    throw new Error(`Chaos scan failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};
