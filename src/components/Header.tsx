import { ChevronLeft, ChevronRight, Sun } from 'lucide-react';

interface HeaderProps {
  year: number;
  onYearChange: (year: number) => void;
}

export const Header = ({ year, onYearChange }: HeaderProps) => {
  const currentYear = new Date().getFullYear();

  const handlePreviousYear = () => {
    onYearChange(year - 1);
  };

  const handleNextYear = () => {
    onYearChange(year + 1);
  };

  const handleToday = () => {
    onYearChange(currentYear);
  };

  return (
    <header className="retro-card mb-8 animate-slide-up">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Title */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-retro-yellow rounded-full flex items-center justify-center retro-shadow">
            <Sun className="w-7 h-7 text-retro-orange animate-bounce-slow" />
          </div>
          <div>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-retro-orange">
              Mood Pixel
            </h1>
            <p className="text-sm sm:text-base text-text-secondary font-medium">
              Track Your Vibes ✨
            </p>
          </div>
        </div>

        {/* Year Navigation */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePreviousYear}
            className="w-12 h-12 bg-retro-teal hover:bg-retro-teal/80 rounded-2xl flex items-center justify-center retro-shadow transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-0 active:translate-y-0"
            aria-label="Previous year"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <div className="flex flex-col items-center gap-2 min-w-[140px]">
            <span className="text-5xl font-display font-bold text-retro-coral tabular-nums">
              {year}
            </span>
            {year !== currentYear && (
              <button
                onClick={handleToday}
                className="px-4 py-1.5 text-sm font-display font-semibold bg-retro-mustard hover:bg-retro-mustard/80 text-white rounded-full retro-shadow transition-all hover:translate-x-[-2px] hover:translate-y-[-2px]"
                aria-label="Go to current year"
              >
                Today!
              </button>
            )}
          </div>

          <button
            onClick={handleNextYear}
            className="w-12 h-12 bg-retro-teal hover:bg-retro-teal/80 rounded-2xl flex items-center justify-center retro-shadow transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-0 active:translate-y-0"
            aria-label="Next year"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
};
