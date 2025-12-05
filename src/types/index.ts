export interface ChaosReport {
  score: number;
  logs: string[];
  screenshotUrl: string;
  timestamp: string;
}

export interface Haunting {
  id: string;
  name: string;
  passed: boolean;
  severity: 'low' | 'medium' | 'high';
  message: string;
}
