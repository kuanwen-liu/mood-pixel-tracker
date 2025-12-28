# Mood Pixel Tracker ✨

A retro-inspired mood tracking app where you can log your daily vibes using a colorful yearly calendar grid. Track your emotional journey with a playful, nostalgic interface.

![Mood Pixel Tracker](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat&logo=tailwindcss)

## Features

- **Yearly Calendar Grid**: View all 12 months at a glance with daily mood pixels
- **5 Mood Types**: Track your vibes with Amazing ★, Good ●, Neutral ◐, Bad ▼, and Terrible ✕
- **Retro Playful Design**: Warm vintage colors, fun geometric shapes, and nostalgic aesthetics
- **Statistics Dashboard**: See mood distribution with percentages and tracking progress
- **Year Navigation**: Navigate between years to view historical mood data
- **LocalStorage Persistence**: Your mood data is saved locally and persists across sessions
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Future Date Handling**: Can't log moods for future dates - keeps you honest!
- **Today Indicator**: Current day is highlighted with a ring border

## Tech Stack

- **React 19.2** - Modern UI library with latest features
- **TypeScript 5.9** - Type-safe development
- **Vite 7.2** - Lightning-fast build tool
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **LocalStorage API** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mood-pixel-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## How to Use

1. **Select a Day**: Click on any past or current day in the calendar grid
2. **Choose Your Mood**: Select from 5 mood options in the modal:
   - ★ Amazing (Warm Yellow)
   - ● Good (Teal)
   - ◐ Neutral (Orange)
   - ▼ Bad (Peach)
   - ✕ Terrible (Coral)
3. **View Stats**: Check your mood distribution and tracking progress at the top
4. **Navigate Years**: Use the arrow buttons to view different years
5. **Clear Moods**: Click a logged day and select "Clear Mood" to remove it

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx       # Year navigation header
│   ├── MoodStats.tsx    # Statistics dashboard
│   ├── YearGrid.tsx     # 12-month grid container
│   ├── MonthGrid.tsx    # Single month grid
│   ├── DayCell.tsx      # Individual day pixel
│   └── MoodSelector.tsx # Mood selection modal
├── types/
│   └── mood.ts          # TypeScript type definitions
├── utils/
│   ├── dateUtils.ts     # Date manipulation helpers
│   ├── statsUtils.ts    # Statistics calculations
│   └── storageUtils.ts  # LocalStorage helpers
├── constants/
│   └── moods.ts         # Mood configuration
├── hooks/
│   └── useMoodData.ts   # Mood data management hook
├── App.tsx              # Main application
├── index.css            # Global styles & Tailwind
└── main.tsx             # Application entry point
```

## Data Storage

Mood data is stored in browser localStorage with year-specific keys:
- Key format: `mood-pixel-tracker-{year}`
- Data format: `{ "YYYY-MM-DD": "moodType", ... }`

Example:
```json
{
  "2025-12-27": "amazing",
  "2025-12-26": "good",
  "2025-12-25": "neutral"
}
```

## Design Philosophy

The Mood Pixel Tracker embraces a **Retro Playful** aesthetic:
- Warm vintage color palette (yellows, teals, corals, oranges)
- Simple geometric shapes for mood indicators
- Retro box shadows (4px 4px offset)
- Fredoka display font for headers
- Cheerful, nostalgic vibes throughout

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Modern mobile browsers

## Acknowledgments

- Icons by [Lucide React](https://lucide.dev/)
- Fonts: Fredoka & Inter from Google Fonts
- Built using React + Vite
