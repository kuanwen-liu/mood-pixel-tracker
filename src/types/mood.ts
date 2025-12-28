export type MoodType = 'amazing' | 'good' | 'neutral' | 'bad' | 'terrible';

export interface MoodData {
  [dateKey: string]: MoodType; // YYYY-MM-DD: mood
}

export interface MoodStats {
  amazing: number;
  good: number;
  neutral: number;
  bad: number;
  terrible: number;
  total: number;
}

export interface MoodConfig {
  type: MoodType;
  label: string;
  bgColor: string;
  hoverColor: string;
}
