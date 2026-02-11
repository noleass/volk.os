
export type Language = 'en' | 'es';
export type Timezone = 'UTC' | 'EST' | 'GMT' | 'CET' | 'JST';

export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
  timestamp: Date;
}

export interface SystemStatus {
  booted: boolean;
  chaosMode: boolean;
  authenticated: boolean;
  user?: string;
  language: Language;
  timezone: Timezone;
}
