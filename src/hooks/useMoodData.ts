import { useState, useEffect } from 'react';
import type { MoodData, MoodType } from '../types/mood';
import { loadMoodData, saveMoodData } from '../utils/storageUtils';

export const useMoodData = (year: number) => {
  const [moodData, setMoodData] = useState<MoodData>({});

  // Load data when year changes
  useEffect(() => {
    const data = loadMoodData(year);
    setMoodData(data);
  }, [year]);

  const setMood = (dateKey: string, mood: MoodType) => {
    setMoodData((prev) => {
      const newData = {
        ...prev,
        [dateKey]: mood,
      };
      saveMoodData(year, newData);
      return newData;
    });
  };

  const removeMood = (dateKey: string) => {
    setMoodData((prev) => {
      const newData = { ...prev };
      delete newData[dateKey];
      saveMoodData(year, newData);
      return newData;
    });
  };

  const getMood = (dateKey: string): MoodType | null => {
    return moodData[dateKey] || null;
  };

  return { moodData, setMood, removeMood, getMood };
};
