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

  const getMoodShape = () => {
    if (!mood) return null;
    const shapes = {
      amazing: '★',
      good: '●',
      neutral: '◐',
      bad: '▼',
      terrible: '✕',
    };
    return shapes[mood];
  };

  return (
    <button
      onClick={handleClick}
      disabled={isFuture}
      className={`
        relative
        w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12
        rounded-2xl
        flex items-center justify-center
        text-xs sm:text-sm font-display font-bold
        border-2
        transition-all duration-200
        ${isFuture
          ? 'opacity-30 cursor-not-allowed bg-gray-100 border-gray-200'
          : 'cursor-pointer hover:scale-110 hover:rotate-3 active:scale-95'
        }
        ${isTodayDate ? 'ring-4 ring-retro-coral ring-offset-2 animate-wiggle' : ''}
        ${mood
          ? 'border-text-primary/20'
          : 'bg-white border-text-primary/10 hover:border-retro-teal hover:bg-retro-mint'
        }
      `}
      style={{
        backgroundColor: mood ? MOOD_CONFIGS[mood].bgColor : undefined,
        boxShadow: mood && !isFuture
          ? '3px 3px 0px rgba(45, 49, 66, 0.15)'
          : undefined,
      }}
      aria-label={`${month + 1}/${day}/${year}${mood ? ` - ${MOOD_CONFIGS[mood].label}` : ''}`}
      aria-disabled={isFuture}
    >
      {/* Day number or shape */}
      <span className={`relative z-10 text-text-primary ${mood ? 'text-lg sm:text-xl' : ''}`}>
        {mood ? getMoodShape() : day}
      </span>
    </button>
  );
};
