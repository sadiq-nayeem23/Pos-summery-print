
export interface SummaryData {
  title: string;
  timestamp: string;
  content: string;
  originalLength: number;
  summaryLength: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
