import { useMemo } from 'react';
import { format, subDays, addDays, differenceInCalendarDays } from 'date-fns';
import type { HabitStats } from '../models/types';
import {
  getCompletionsForHabitInRange,
  getTotalCompletionsForHabit,
} from './useCompletions';

function getDayOfWeek(date: Date): number {
  return date.getDay(); // 0=Sunday, matches Android's value % 7
}

export function calculateCurrentStreak(
  frequency: number[],
  completionDates: Set<string>,
  today: Date
): number {
  let streak = 0;
  let currentDate: Date;

  const todayDow = getDayOfWeek(today);
  const todayStr = format(today, 'yyyy-MM-dd');

  if (frequency.includes(todayDow)) {
    if (completionDates.has(todayStr)) {
      streak++;
      currentDate = subDays(today, 1);
    } else {
      currentDate = subDays(today, 1);
    }
  } else {
    currentDate = subDays(today, 1);
  }

  for (let i = 0; i < 365; i++) {
    const dow = getDayOfWeek(currentDate);
    if (frequency.includes(dow)) {
      if (completionDates.has(format(currentDate, 'yyyy-MM-dd'))) {
        streak++;
      } else {
        break;
      }
    }
    currentDate = subDays(currentDate, 1);
  }

  return streak;
}

export function calculateBestStreak(
  frequency: number[],
  completionDates: Set<string>,
  startDate: Date,
  endDate: Date
): number {
  let best = 0;
  let current = 0;
  let date = new Date(startDate);

  while (differenceInCalendarDays(endDate, date) >= 0) {
    const dow = getDayOfWeek(date);
    if (frequency.includes(dow)) {
      if (completionDates.has(format(date, 'yyyy-MM-dd'))) {
        current++;
        best = Math.max(best, current);
      } else {
        current = 0;
      }
    }
    date = addDays(date, 1);
  }

  return best;
}

export function calculateCompletionRate(
  frequency: number[],
  completionDates: Set<string>,
  startDate: Date,
  endDate: Date
): { rate: number; completed: number; scheduled: number } {
  let scheduled = 0;
  let completed = 0;
  let date = new Date(startDate);

  while (differenceInCalendarDays(endDate, date) >= 0) {
    const dow = getDayOfWeek(date);
    if (frequency.includes(dow)) {
      scheduled++;
      if (completionDates.has(format(date, 'yyyy-MM-dd'))) {
        completed++;
      }
    }
    date = addDays(date, 1);
  }

  return {
    rate: scheduled > 0 ? completed / scheduled : 0,
    completed,
    scheduled,
  };
}

export async function calculateHabitStats(
  habitId: number,
  frequency: number[]
): Promise<HabitStats> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const thirtyDaysAgo = subDays(today, 30);
  const yearAgo = subDays(today, 365);

  const [recentCompletions, allCompletions, totalCompletions] = await Promise.all([
    getCompletionsForHabitInRange(habitId, thirtyDaysAgo, today),
    getCompletionsForHabitInRange(habitId, yearAgo, today),
    getTotalCompletionsForHabit(habitId),
  ]);

  const recentDates = new Set(recentCompletions.map((c) => c.date));
  const allDates = new Set(allCompletions.map((c) => c.date));

  const currentStreak = calculateCurrentStreak(frequency, allDates, today);
  const bestStreak = calculateBestStreak(frequency, allDates, yearAgo, today);

  const rate7 = calculateCompletionRate(frequency, recentDates, subDays(today, 6), today);
  const rate7Prev = calculateCompletionRate(
    frequency,
    recentDates,
    subDays(today, 13),
    subDays(today, 7)
  );
  const rate30 = calculateCompletionRate(frequency, recentDates, thirtyDaysAgo, today);

  return {
    currentStreak,
    bestStreak,
    completionRate7Days: rate7.rate,
    completionRate7DaysPrevious: rate7Prev.rate,
    completedDays7: rate7.completed,
    scheduledDays7: rate7.scheduled,
    completionRate30Days: rate30.rate,
    totalCompletions,
  };
}

export function useStreakMap(
  completedDates: Set<string>,
  scheduledDays: number[],
  year: number,
  month: number // 0-indexed
): Map<string, number> {
  return useMemo(() => {
    if (completedDates.size === 0) return new Map();

    const result = new Map<string, number>();
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);
    const scanStart = subDays(monthStart, 60);
    let date = new Date(scanStart);
    let currentStreak = 0;

    while (differenceInCalendarDays(monthEnd, date) >= 0) {
      const dow = getDayOfWeek(date);
      if (scheduledDays.includes(dow)) {
        const dateStr = format(date, 'yyyy-MM-dd');
        if (completedDates.has(dateStr)) {
          currentStreak++;
          if (differenceInCalendarDays(date, monthStart) >= 0) {
            result.set(dateStr, currentStreak);
          }
        } else {
          currentStreak = 0;
        }
      }
      date = addDays(date, 1);
    }

    return result;
  }, [completedDates, scheduledDays, year, month]);
}
