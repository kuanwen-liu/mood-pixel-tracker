import { calculateMoodStats, calculateTrackingProgress } from '../utils/statsUtils';
import { MOOD_CONFIGS, MOOD_ORDER } from '../constants/moods';
import type { MoodData } from '../types/mood';

interface MoodStatsProps {
  moodData: MoodData;
  year: number;
}

export const MoodStats = ({ moodData, year }: MoodStatsProps) => {
  const stats = calculateMoodStats(moodData);
  const progress = calculateTrackingProgress(moodData, year);

  return (
    <div className="retro-card mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="mb-6">
        <h2 className="text-3xl font-display font-bold text-retro-coral mb-3">
          Your Vibe Check ✨
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-3 bg-retro-mint rounded-full overflow-hidden border-2 border-text-primary/10">
            <div
              className="h-full bg-retro-teal rounded-full transition-all duration-1000"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <span className="text-sm font-display font-bold text-text-secondary tabular-nums">
            {progress.logged}/{progress.available}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {MOOD_ORDER.map((moodType) => {
          const config = MOOD_CONFIGS[moodType];
          const count = stats[moodType];
          const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
          const shape = {
            amazing: '★',
            good: '●',
            neutral: '◐',
            bad: '▼',
            terrible: '✕',
          }[moodType];

          return (
            <div
              key={moodType}
              className="rounded-2xl p-4 retro-shadow border-2 border-text-primary/10 hover:scale-105 hover:rotate-2 transition-all duration-200"
              style={{ backgroundColor: config.bgColor }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl font-display">
                  {shape}
                </span>
                <span className="text-xs font-display font-bold text-text-primary uppercase">
                  {config.label}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-display font-bold text-text-primary tabular-nums">
                  {count}
                </span>
                {stats.total > 0 && (
                  <span className="text-sm text-text-secondary font-display font-semibold tabular-nums">
                    {percentage.toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
