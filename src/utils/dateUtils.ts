/**
 * Get number of days in a specific month
 */
export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

/**
 * Get the first day of week for a month (0 = Sunday, 6 = Saturday)
 */
export const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};

/**
 * Format date to YYYY-MM-DD
 */
export const formatDate = (year: number, month: number, day: number): string => {
  const monthStr = String(month + 1).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');
  return `${year}-${monthStr}-${dayStr}`;
};

/**
 * Check if a date is in the future
 */
export const isFutureDate = (year: number, month: number, day: number): boolean => {
  const date = new Date(year, month, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today;
};

/**
 * Check if a date is today
 */
export const isToday = (year: number, month: number, day: number): boolean => {
  const date = new Date(year, month, day);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Get month name
 */
export const getMonthName = (month: number): string => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month];
};

/**
 * Get short month name
 */
export const getShortMonthName = (month: number): string => {
  return getMonthName(month).substring(0, 3);
};

/**
 * Parse date string (YYYY-MM-DD) to readable format
 */
export const formatDateString = (dateKey: string): string => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return `${getMonthName(month - 1)} ${day}, ${year}`;
};
