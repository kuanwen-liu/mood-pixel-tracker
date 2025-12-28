import { useState } from 'react';
import { MonthGrid } from './MonthGrid';
import { MoodSelector } from './MoodSelector';
import type { MoodData, MoodType } from '../types/mood';

interface YearGridProps {
  year: number;
  moodData: MoodData;
  onMoodChange: (dateKey: string, mood: MoodType | null) => void;
}

export const YearGrid = ({ year, moodData, onMoodChange }: YearGridProps) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showMoodSelector, setShowMoodSelector] = useState(false);

  const handleDayClick = (dateKey: string) => {
    setSelectedDate(dateKey);
    setShowMoodSelector(true);
  };

  const handleMoodSelect = (mood: MoodType | null) => {
    if (selectedDate) {
      onMoodChange(selectedDate, mood);
    }
  };

  const handleClose = () => {
    setShowMoodSelector(false);
    setSelectedDate(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, month) => (
          <MonthGrid
            key={month}
            year={year}
            month={month}
            moodData={moodData}
            onDayClick={handleDayClick}
          />
        ))}
      </div>

      <MoodSelector
        isOpen={showMoodSelector}
        onClose={handleClose}
        dateKey={selectedDate || ''}
        currentMood={selectedDate ? moodData[selectedDate] || null : null}
        onSelect={handleMoodSelect}
      />
    </>
  );
};
