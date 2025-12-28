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
    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
      <div className="mb-4">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
          Mood Statistics
        </h2>
        <p className="text-sm text-gray-600">
          {progress.logged} of {progress.available} days logged ({progress.percentage.toFixed(1)}%)
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {MOOD_ORDER.map((moodType) => {
          const config = MOOD_CONFIGS[moodType];
          const count = stats[moodType];
          const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;

          return (
            <div
              key={moodType}
              className="flex flex-col p-3 rounded-lg border border-gray-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: config.bgColor }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {config.label}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">{count}</span>
                {stats.total > 0 && (
                  <span className="text-sm text-gray-500">
                    {percentage.toFixed(0)}%
                  </span>
                )}
              </div>
              {stats.total > 0 && (
                <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: config.bgColor,
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
