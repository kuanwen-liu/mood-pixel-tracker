import type { MoodData, MoodStats } from '../types/mood';

export const calculateMoodStats = (moodData: MoodData): MoodStats => {
  const stats: MoodStats = {
    amazing: 0,
    good: 0,
    neutral: 0,
    bad: 0,
    terrible: 0,
    total: 0,
  };

  Object.values(moodData).forEach((mood) => {
    if (mood in stats) {
      stats[mood as keyof Omit<MoodStats, 'total'>]++;
      stats.total++;
    }
  });

  return stats;
};

export const calculateTrackingProgress = (
  moodData: MoodData,
  year: number
): { logged: number; available: number; percentage: number } => {
  const today = new Date();
  const currentYear = today.getFullYear();

  let availableDays = 0;

  if (year < currentYear) {
    // Past year: all days available
    availableDays = isLeapYear(year) ? 366 : 365;
  } else if (year === currentYear) {
    // Current year: days up to today
    const startOfYear = new Date(year, 0, 1);
    availableDays = Math.floor((today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  } else {
    // Future year: 0 days available
    availableDays = 0;
  }

  const logged = Object.keys(moodData).length;
  const percentage = availableDays > 0 ? (logged / availableDays) * 100 : 0;

  return { logged, available: availableDays, percentage };
};

const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};
