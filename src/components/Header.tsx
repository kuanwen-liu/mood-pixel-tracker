import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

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
    <header className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Mood Pixel Tracker
          </h1>
        </div>

        {/* Year Navigation */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handlePreviousYear}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Previous year"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-gray-900 min-w-[100px] text-center">
              {year}
            </span>
            {year !== currentYear && (
              <button
                onClick={handleToday}
                className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors"
                aria-label="Go to current year"
              >
                Today
              </button>
            )}
          </div>

          <button
            onClick={handleNextYear}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Next year"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
