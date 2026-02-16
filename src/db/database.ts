import Dexie, { type Table } from 'dexie';

export interface HabitRecord {
  id?: number;
  name: string;
  emoji: string;
  frequency: number[]; // 0=Sunday, 1=Monday, ..., 6=Saturday
  createdAt: number;
  sortOrder: number;
  isArchived: boolean;
}

export interface CompletionRecord {
  id?: number;
  habitId: number;
  date: string; // "YYYY-MM-DD"
  completedAt: number;
}

class HabitDatabase extends Dexie {
  habits!: Table<HabitRecord>;
  completions!: Table<CompletionRecord>;

  constructor() {
    super('HabitTrackerDB');
    this.version(1).stores({
      habits: '++id, name, sortOrder, isArchived',
      completions: '++id, habitId, date, [habitId+date]',
    });
  }
}

export const db = new HabitDatabase();
