import { useState, useEffect, useCallback } from 'react';
import { subDays, startOfWeek } from 'date-fns';
import type { Habit, HabitStats, WeeklySummary } from '../models/types';
import { calculateHabitStats } from './useStreak';
import { getAllCompletionsInRange } from './useCompletions';

export function useStats(habits: Habit[]) {
  const [habitStats, setHabitStats] = useState<Record<number, HabitStats>>({});
  const [weeklySummary, setWeeklySummary] = useState<WeeklySummary>({
    completionsThisWeek: 0,
    daysActiveThisWeek: 0,
    completionsLastWeek: 0,
    daysActiveLastWeek: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const loadStats = useCallback(async () => {
    if (habits.length === 0) return;
    setIsLoading(true);

    const stats: Record<number, HabitStats> = {};
    for (const habit of habits) {
      stats[habit.id] = await calculateHabitStats(habit.id, habit.frequency);
    }
    setHabitStats(stats);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekStart = startOfWeek(today, { weekStartsOn: 0 });
    const lastWeekStart = subDays(weekStart, 7);
    const lastWeekEnd = subDays(weekStart, 1);

    const [thisWeek, lastWeek] = await Promise.all([
      getAllCompletionsInRange(weekStart, today),
      getAllCompletionsInRange(lastWeekStart, lastWeekEnd),
    ]);

    setWeeklySummary({
      completionsThisWeek: thisWeek.length,
      daysActiveThisWeek: new Set(thisWeek.map((c) => c.date)).size,
      completionsLastWeek: lastWeek.length,
      daysActiveLastWeek: new Set(lastWeek.map((c) => c.date)).size,
    });

    setIsLoading(false);
  }, [habits]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return { habitStats, weeklySummary, isLoading, reloadStats: loadStats };
}
