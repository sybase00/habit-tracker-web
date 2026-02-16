import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import type { Habit } from '../models/types';

export function useHabits() {
  const habits = useLiveQuery(
    () => db.habits.where('isArchived').equals(0).sortBy('sortOrder'),
    [],
    []
  );

  const allHabits: Habit[] = (habits ?? []).map((h) => ({
    id: h.id!,
    name: h.name,
    emoji: h.emoji,
    frequency: h.frequency,
    createdAt: h.createdAt,
    sortOrder: h.sortOrder,
    isArchived: h.isArchived,
  }));

  return allHabits;
}

export function useHabitById(id: number | undefined) {
  return useLiveQuery(
    () => (id != null ? db.habits.get(id) : undefined),
    [id],
    undefined
  );
}

export async function createHabit(
  name: string,
  emoji: string,
  frequency: number[]
) {
  const count = await db.habits.count();
  return db.habits.add({
    name,
    emoji,
    frequency,
    createdAt: Date.now(),
    sortOrder: count,
    isArchived: false,
  });
}

export async function updateHabit(
  id: number,
  updates: { name?: string; emoji?: string; frequency?: number[] }
) {
  await db.habits.update(id, updates);
}

export async function archiveHabit(id: number) {
  await db.habits.update(id, { isArchived: true });
}
