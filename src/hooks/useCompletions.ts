import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { db } from '../db/database';
import type { Habit, HabitWithCompletion, HabitCompletion } from '../models/types';

export function useHabitsForDate(habits: Habit[], date: Date): HabitWithCompletion[] {
  const dateStr = format(date, 'yyyy-MM-dd');
  const dayOfWeek = date.getDay(); // 0=Sunday

  const scheduledHabits = habits.filter((h) => h.frequency.includes(dayOfWeek));
  const habitIds = scheduledHabits.map((h) => h.id);

  const completions = useLiveQuery(
    () =>
      db.completions
        .where('[habitId+date]')
        .anyOf(habitIds.map((id) => [id, dateStr]))
        .toArray(),
    [dateStr, habitIds.join(',')],
    []
  );

  const completedIds = new Set((completions ?? []).map((c) => c.habitId));

  return scheduledHabits
    .map((habit) => ({
      habit,
      isCompleted: completedIds.has(habit.id),
    }))
    .sort((a, b) => (a.isCompleted === b.isCompleted ? 0 : a.isCompleted ? 1 : -1));
}

export function useCompletionsForHabitInRange(
  habitId: number | undefined,
  startDate: Date,
  endDate: Date
): HabitCompletion[] {
  const start = format(startDate, 'yyyy-MM-dd');
  const end = format(endDate, 'yyyy-MM-dd');

  const completions = useLiveQuery(
    () => {
      if (habitId == null) return [];
      return db.completions
        .where('habitId')
        .equals(habitId)
        .filter((c) => c.date >= start && c.date <= end)
        .toArray();
    },
    [habitId, start, end],
    []
  );

  return completions ?? [];
}

export async function toggleCompletion(habitId: number, date: Date) {
  const dateStr = format(date, 'yyyy-MM-dd');
  const existing = await db.completions
    .where('[habitId+date]')
    .equals([habitId, dateStr])
    .first();

  if (existing) {
    await db.completions.delete(existing.id!);
  } else {
    await db.completions.add({
      habitId,
      date: dateStr,
      completedAt: Date.now(),
    });
  }
}

export async function getAllCompletionsInRange(
  startDate: Date,
  endDate: Date
): Promise<HabitCompletion[]> {
  const start = format(startDate, 'yyyy-MM-dd');
  const end = format(endDate, 'yyyy-MM-dd');
  return db.completions
    .filter((c) => c.date >= start && c.date <= end)
    .toArray() as Promise<HabitCompletion[]>;
}

export async function getCompletionsForHabitInRange(
  habitId: number,
  startDate: Date,
  endDate: Date
): Promise<HabitCompletion[]> {
  const start = format(startDate, 'yyyy-MM-dd');
  const end = format(endDate, 'yyyy-MM-dd');
  return db.completions
    .where('habitId')
    .equals(habitId)
    .filter((c) => c.date >= start && c.date <= end)
    .toArray() as Promise<HabitCompletion[]>;
}

export async function getTotalCompletionsForHabit(habitId: number): Promise<number> {
  return db.completions.where('habitId').equals(habitId).count();
}
