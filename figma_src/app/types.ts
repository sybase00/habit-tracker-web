export interface HabitHistoryEntry {
  date: string;
  completed: boolean;
  isRestDay?: boolean;
  note?: string;
}

export type ScheduleType = "daily" | "specific" | "custom";
export type TimeOfDay = "morning" | "afternoon" | "evening" | "anytime";
export type ThemeName = "lavender" | "ocean" | "forest" | "sunset" | "minimal";

export interface Habit {
  id: string;
  name: string;
  color: string;
  customColor?: string;
  icon?: string;
  difficulty?: "easy" | "medium" | "hard";
  streak: number;
  completedToday: boolean;
  lastCompleted: string | null;
  history?: HabitHistoryEntry[];
  schedule?: {
    type: ScheduleType;
    days?: number[]; // 0-6 for Sunday-Saturday
  };
  timeOfDay?: TimeOfDay;
  isPaused?: boolean;
  order?: number;
}

export interface UserStats {
  totalXP: number;
  level: number;
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
  perfectDayStreak: number;
  streakFreezesUsed?: number;
  lastFreezeMonth?: string;
}

export interface AppSettings {
  theme: ThemeName;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  showArchivedHabits: boolean;
  motivationalQuotes: boolean;
}

export const THEMES = {
  lavender: {
    name: "Lavender Dreams",
    colors: {
      primary: "#b8a8d9",
      secondary: "#d4c5e8",
      accent: "#9b87c7",
      background: "#f9f7fc",
      foreground: "#4a3f5c",
    },
  },
  ocean: {
    name: "Ocean Breeze",
    colors: {
      primary: "#87c9d9",
      secondary: "#b3e0ea",
      accent: "#5fb3c7",
      background: "#f0f9fb",
      foreground: "#2d4f5c",
    },
  },
  forest: {
    name: "Forest Calm",
    colors: {
      primary: "#a8c9a8",
      secondary: "#c5e0c5",
      accent: "#87b387",
      background: "#f5faf5",
      foreground: "#3f5c3f",
    },
  },
  sunset: {
    name: "Sunset Glow",
    colors: {
      primary: "#f3c5a8",
      secondary: "#f8ddc5",
      accent: "#e8a87d",
      background: "#fef9f5",
      foreground: "#5c4a3f",
    },
  },
  minimal: {
    name: "Minimal Gray",
    colors: {
      primary: "#a0a0a0",
      secondary: "#d0d0d0",
      accent: "#808080",
      background: "#fafafa",
      foreground: "#3a3a3a",
    },
  },
};

export const MOTIVATIONAL_QUOTES = [
  "Small steps lead to big changes! 🌱",
  "You're building the life you want, one habit at a time! 💪",
  "Consistency is your superpower! ✨",
  "Today is another chance to grow! 🌟",
  "Progress, not perfection! 🎯",
  "You showed up. That's what matters! 👏",
  "Every day is a fresh start! 🌅",
  "Your future self will thank you! 🙏",
  "Small wins compound into big victories! 🏆",
  "You're stronger than you think! 💎",
  "Keep going, you're doing amazing! 🚀",
  "Trust the process! 🌈",
  "One day at a time, one habit at a time! 🎨",
  "You've got this! 💫",
  "Believe in your journey! 🦋",
];
