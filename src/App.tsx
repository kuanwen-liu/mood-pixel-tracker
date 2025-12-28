import { useState } from 'react';
import { Header } from './components/Header';
import { MoodStats } from './components/MoodStats';
import { YearGrid } from './components/YearGrid';
import { useMoodData } from './hooks/useMoodData';
import type { MoodType } from './types/mood';

function App() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const { moodData, setMood, removeMood } = useMoodData(year);

  const handleMoodChange = (dateKey: string, mood: MoodType | null) => {
    if (mood === null) {
      removeMood(dateKey);
    } else {
      setMood(dateKey, mood);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <Header year={year} onYearChange={setYear} />
        <MoodStats moodData={moodData} year={year} />
        <YearGrid
          year={year}
          moodData={moodData}
          onMoodChange={handleMoodChange}
        />
      </div>
    </div>
  );
}

export default App;
