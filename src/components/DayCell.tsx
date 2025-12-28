import { isFutureDate, isToday } from '../utils/dateUtils';
import { MOOD_CONFIGS } from '../constants/moods';
import type { MoodType } from '../types/mood';

interface DayCellProps {
  year: number;
  month: number;
  day: number;
  mood: MoodType | null;
  onClick: (day: number) => void;
}

export const DayCell = ({ year, month, day, mood, onClick }: DayCellProps) => {
  const isFuture = isFutureDate(year, month, day);
  const isTodayDate = isToday(year, month, day);

  const handleClick = () => {
    if (!isFuture) {
      onClick(day);
    }
  };

  const getBgColor = () => {
    if (mood) {
      return MOOD_CONFIGS[mood].bgColor;
    }
    return isFuture ? '#F9FAFB' : '#E5E7EB';
  };

  const getHoverBgColor = () => {
    if (isFuture) return undefined;
    if (mood) {
      return MOOD_CONFIGS[mood].hoverColor;
    }
    return '#D1D5DB';
  };

  return (
    <button
      onClick={handleClick}
      disabled={isFuture}
      className={`
        w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10
        rounded
        flex items-center justify-center
        text-xs sm:text-sm
        font-medium
        transition-all duration-200
        ${isFuture ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:scale-110'}
        ${isTodayDate ? 'ring-2 ring-blue-500 ring-offset-1' : ''}
        ${mood ? 'text-gray-700' : 'text-gray-500'}
      `}
      style={{
        backgroundColor: getBgColor(),
      }}
      onMouseEnter={(e) => {
        if (!isFuture && getHoverBgColor()) {
          e.currentTarget.style.backgroundColor = getHoverBgColor()!;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = getBgColor();
      }}
      aria-label={`${month + 1}/${day}/${year}${mood ? ` - ${MOOD_CONFIGS[mood].label}` : ''}`}
      aria-disabled={isFuture}
    >
      {day}
    </button>
  );
};
