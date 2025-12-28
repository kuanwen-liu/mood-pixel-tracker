import { DayCell } from './DayCell';
import { getDaysInMonth, getFirstDayOfMonth, getShortMonthName, formatDate } from '../utils/dateUtils';
import type { MoodData } from '../types/mood';

interface MonthGridProps {
  year: number;
  month: number;
  moodData: MoodData;
  onDayClick: (dateKey: string) => void;
}

export const MonthGrid = ({ year, month, moodData, onDayClick }: MonthGridProps) => {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = getFirstDayOfMonth(year, month);

  const handleDayClick = (day: number) => {
    const dateKey = formatDate(year, month, day);
    onDayClick(dateKey);
  };

  // Retro color for each month
  const monthColors = [
    'retro-yellow', 'retro-mint', 'retro-peach', 'retro-teal',
    'retro-coral', 'retro-yellow', 'retro-mint', 'retro-peach',
    'retro-teal', 'retro-coral', 'retro-yellow', 'retro-mint'
  ];

  return (
    <div className={`bg-${monthColors[month]} rounded-3xl p-5 retro-shadow border-2 border-text-primary/10 hover:scale-105 transition-transform duration-300`}>
      {/* Month Label */}
      <h3 className="text-base sm:text-lg font-display font-bold text-retro-orange mb-4 text-center">
        {getShortMonthName(month)}
      </h3>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {/* Empty cells for offset */}
        {Array.from({ length: firstDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateKey = formatDate(year, month, day);
          const mood = moodData[dateKey] || null;

          return (
            <DayCell
              key={day}
              year={year}
              month={month}
              day={day}
              mood={mood}
              onClick={handleDayClick}
            />
          );
        })}
      </div>
    </div>
  );
};
