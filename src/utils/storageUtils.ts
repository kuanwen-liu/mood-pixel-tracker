import type { MoodData } from '../types/mood';

const STORAGE_KEY_PREFIX = 'mood-pixel-tracker';

export const getMoodDataKey = (year: number): string => {
  return `${STORAGE_KEY_PREFIX}-${year}`;
};

export const loadMoodData = (year: number): MoodData => {
  try {
    const key = getMoodDataKey(year);
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error loading mood data:', error);
    return {};
  }
};

export const saveMoodData = (year: number, data: MoodData): void => {
  try {
    const key = getMoodDataKey(year);
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving mood data:', error);
  }
};
