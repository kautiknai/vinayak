export function generateBookingId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'VHS-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function formatCurrency(amount: number): string {
  return `\u20B9${amount.toLocaleString('en-IN')}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-IN', options);
}

export function formatTime(time: string): string {
  return time;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function getDaysFromNow(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

export function getDateString(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function isDateInPast(dateStr: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dateStr) < today;
}

export function getNext14Days(): { date: Date; dateStr: string; dayName: string; dayNum: number; month: string }[] {
  const days = [];
  for (let i = 0; i < 14; i++) {
    const date = getDaysFromNow(i);
    days.push({
      date,
      dateStr: getDateString(date),
      dayName: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      dayNum: date.getDate(),
      month: date.toLocaleDateString('en-IN', { month: 'short' }),
    });
  }
  return days;
}

export function calculateLoyaltyTier(points: number): 'Bronze' | 'Silver' | 'Gold' | 'Platinum' {
  if (points >= 3000) return 'Platinum';
  if (points >= 1500) return 'Gold';
  if (points >= 500) return 'Silver';
  return 'Bronze';
}

export function pointsToNextTier(points: number): { nextTier: string; pointsNeeded: number } {
  if (points >= 3000) return { nextTier: 'Platinum', pointsNeeded: 0 };
  if (points >= 1500) return { nextTier: 'Platinum', pointsNeeded: 3000 - points };
  if (points >= 500) return { nextTier: 'Gold', pointsNeeded: 1500 - points };
  return { nextTier: 'Silver', pointsNeeded: 500 - points };
}
