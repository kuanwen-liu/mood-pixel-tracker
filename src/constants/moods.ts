import type { MoodConfig, MoodType } from '../types/mood';

export const MOOD_CONFIGS: Record<MoodType, MoodConfig> = {
  amazing: {
    type: 'amazing',
    label: 'Amazing',
    bgColor: '#A7F3D0',
    hoverColor: '#6EE7B7',
  },
  good: {
    type: 'good',
    label: 'Good',
    bgColor: '#BAE6FD',
    hoverColor: '#7DD3FC',
  },
  neutral: {
    type: 'neutral',
    label: 'Neutral',
    bgColor: '#E5E7EB',
    hoverColor: '#D1D5DB',
  },
  bad: {
    type: 'bad',
    label: 'Bad',
    bgColor: '#FED7AA',
    hoverColor: '#FDBA74',
  },
  terrible: {
    type: 'terrible',
    label: 'Terrible',
    bgColor: '#FECACA',
    hoverColor: '#FCA5A5',
  },
};

export const MOOD_ORDER: MoodType[] = ['amazing', 'good', 'neutral', 'bad', 'terrible'];
