export interface Habit {
  id: number;
  name: string;
  emoji: string;
  frequency: number[]; // 0=Sunday, 1=Monday, ..., 6=Saturday
  createdAt: number;
  sortOrder: number;
  isArchived: boolean;
}

export interface HabitCompletion {
  id?: number;
  habitId: number;
  date: string; // "YYYY-MM-DD"
  completedAt: number;
}

export interface HabitWithCompletion {
  habit: Habit;
  isCompleted: boolean;
}

export interface HabitStats {
  currentStreak: number;
  bestStreak: number;
  completionRate7Days: number;
  completionRate7DaysPrevious: number;
  completedDays7: number;
  scheduledDays7: number;
  completionRate30Days: number;
  totalCompletions: number;
}

export interface WeeklySummary {
  completionsThisWeek: number;
  daysActiveThisWeek: number;
  completionsLastWeek: number;
  daysActiveLastWeek: number;
}

export interface UserSettings {
  userName: string;
  userBirthday: string; // "YYYY-MM-DD" or ""
  isCompactView: boolean;
  reminderEnabled: boolean;
  reminderTime: string; // "HH:MM"
  onboardingComplete: boolean;
}

export const DAILY_FREQUENCY = [0, 1, 2, 3, 4, 5, 6];
export const WEEKDAY_FREQUENCY = [1, 2, 3, 4, 5];
export const WEEKEND_FREQUENCY = [0, 6];

export const DEFAULT_EMOJIS = [
  '✅', '💪', '📚', '🏃', '🧘', '💧', '🍎', '😴', '🎯', '✍️',
  '🎨', '🎵', '🧹', '💊', '🌿', '🐕', '📱', '🧠', '❤️', '🌅',
  '🚶', '🥗', '🦷', '📝', '🙏',
];
