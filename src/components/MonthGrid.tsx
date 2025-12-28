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

  return (
    <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm">
      {/* Month Label */}
      <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">
        {getShortMonthName(month)}
      </h3>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for offset */}
        {Array.from({ length: firstDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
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
