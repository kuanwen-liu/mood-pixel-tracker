import { useEffect } from 'react';
import { X } from 'lucide-react';
import { MOOD_CONFIGS, MOOD_ORDER } from '../constants/moods';
import { formatDateString } from '../utils/dateUtils';
import type { MoodType } from '../types/mood';

interface MoodSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  dateKey: string;
  currentMood: MoodType | null;
  onSelect: (mood: MoodType | null) => void;
}

export const MoodSelector = ({
  isOpen,
  onClose,
  dateKey,
  currentMood,
  onSelect,
}: MoodSelectorProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleMoodSelect = (mood: MoodType) => {
    onSelect(mood);
    onClose();
  };

  const handleClear = () => {
    onSelect(null);
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mood-selector-title"
    >
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 id="mood-selector-title" className="text-lg font-semibold text-gray-900">
            {formatDateString(dateKey)}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Mood Options */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
          {MOOD_ORDER.map((moodType) => {
            const config = MOOD_CONFIGS[moodType];
            const isSelected = currentMood === moodType;

            return (
              <button
                key={moodType}
                onClick={() => handleMoodSelect(moodType)}
                className={`
                  flex flex-col items-center justify-center
                  p-4 rounded-lg
                  transition-all duration-200
                  hover:scale-105
                  ${isSelected ? 'ring-2 ring-gray-900 ring-offset-2' : 'hover:shadow-md'}
                `}
                style={{
                  backgroundColor: config.bgColor,
                }}
                aria-label={`Select ${config.label} mood`}
                aria-pressed={isSelected}
              >
                <span className="text-2xl mb-1">
                  {moodType === 'amazing' && '😄'}
                  {moodType === 'good' && '🙂'}
                  {moodType === 'neutral' && '😐'}
                  {moodType === 'bad' && '😕'}
                  {moodType === 'terrible' && '😢'}
                </span>
                <span className="text-sm font-medium text-gray-700">{config.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clear Button */}
        {currentMood && (
          <button
            onClick={handleClear}
            className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
          >
            Clear Mood
          </button>
        )}
      </div>
    </div>
  );
};
