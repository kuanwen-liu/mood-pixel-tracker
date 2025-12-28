import { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/40 backdrop-blur-sm animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mood-selector-title"
    >
      <div className="bg-retro-peach rounded-3xl retro-shadow-lg p-8 max-w-2xl w-full mx-4 animate-scale-in border-4 border-retro-orange">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-retro-mustard" />
            <div>
              <h2 id="mood-selector-title" className="text-2xl font-display font-bold text-retro-orange">
                How's Your Vibe?
              </h2>
              <p className="text-sm text-text-secondary font-medium">
                {formatDateString(dateKey)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white hover:bg-retro-mint rounded-2xl flex items-center justify-center retro-shadow transition-all hover:rotate-90"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-text-primary" />
          </button>
        </div>

        {/* Mood Options */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
          {MOOD_ORDER.map((moodType) => {
            const config = MOOD_CONFIGS[moodType];
            const isSelected = currentMood === moodType;

            return (
              <button
                key={moodType}
                onClick={() => handleMoodSelect(moodType)}
                className={`
                  flex flex-col items-center justify-center
                  p-6 rounded-3xl
                  border-4
                  transition-all duration-200
                  hover:scale-110 hover:-rotate-3 active:scale-95
                  ${isSelected
                    ? 'border-text-primary retro-shadow-lg scale-105'
                    : 'border-text-primary/20 retro-shadow hover:border-retro-teal'
                  }
                `}
                style={{
                  backgroundColor: config.bgColor,
                }}
                aria-label={`Select ${config.label} mood`}
                aria-pressed={isSelected}
              >
                <span className="text-5xl mb-2 font-display">
                  {moodType === 'amazing' && '★'}
                  {moodType === 'good' && '●'}
                  {moodType === 'neutral' && '◐'}
                  {moodType === 'bad' && '▼'}
                  {moodType === 'terrible' && '✕'}
                </span>
                <span className="text-sm font-display font-bold text-text-primary">
                  {config.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clear Button */}
        {currentMood && (
          <button
            onClick={handleClear}
            className="w-full py-3 px-6 bg-white hover:bg-retro-mint text-text-primary rounded-2xl retro-shadow transition-all font-display font-semibold border-2 border-text-primary/10 hover:border-retro-teal"
          >
            Clear Mood
          </button>
        )}
      </div>
    </div>
  );
};
