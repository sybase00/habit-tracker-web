import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { startOfMonth, endOfMonth, subMonths, addMonths, isBefore } from 'date-fns';
import { useHabitById, archiveHabit } from '../hooks/useHabits';
import { useCompletionsForHabitInRange, toggleCompletion } from '../hooks/useCompletions';
import { calculateHabitStats } from '../hooks/useStreak';
import type { HabitStats } from '../models/types';
import CalendarGrid from '../components/CalendarGrid';

export default function HabitDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const habitId = Number(id);

  const habitRecord = useHabitById(habitId);
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [stats, setStats] = useState<HabitStats | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const completions = useCompletionsForHabitInRange(habitId, monthStart, monthEnd);
  const completedDates = new Set(completions.map((c) => c.date));

  const loadStats = useCallback(async () => {
    if (!habitRecord) return;
    const s = await calculateHabitStats(habitId, habitRecord.frequency);
    setStats(s);
  }, [habitId, habitRecord]);

  useEffect(() => {
    loadStats();
  }, [loadStats, completions.length]);

  if (!habitRecord) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <p className="text-muted-charcoal">Loading...</p>
      </div>
    );
  }

  const habit = {
    id: habitRecord.id!,
    name: habitRecord.name,
    emoji: habitRecord.emoji,
    frequency: habitRecord.frequency,
    createdAt: habitRecord.createdAt,
    sortOrder: habitRecord.sortOrder,
    isArchived: habitRecord.isArchived,
  };

  const isPersonalBest =
    stats && stats.currentStreak > 0 && stats.currentStreak >= stats.bestStreak;

  const handleDateClick = async (date: Date) => {
    await toggleCompletion(habitId, date);
  };

  const handleDelete = async () => {
    await archiveHabit(habitId);
    navigate(-1);
  };

  const now = new Date();

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <button onClick={() => navigate(-1)} className="p-2 text-dark-charcoal">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-medium text-dark-charcoal">{habit.name}</h1>
        <button
          onClick={() => navigate(`/edit/${habitId}`)}
          className="p-2 text-dark-charcoal"
        >
          <Pencil size={18} />
        </button>
      </header>

      <div className="px-4 pb-8 space-y-6 overflow-y-auto">
        {/* Emoji + Streak header */}
        <div className="text-center space-y-2">
          <span className="text-6xl">{habit.emoji}</span>
          {stats && (
            <>
              <p className="text-3xl font-light text-dark-charcoal mt-4">
                {stats.currentStreak > 0
                  ? `${stats.currentStreak} days and counting...`
                  : '0 days'}
              </p>
              {stats.currentStreak === 0 && (
                <p className="text-sm text-muted-charcoal">
                  Start your streak today
                </p>
              )}
              {isPersonalBest && (
                <span className="inline-block bg-warm-beige-light text-dark-charcoal text-sm font-semibold px-4 py-1.5 rounded-xl mt-2">
                  🔥 New personal best!
                </span>
              )}
              {!isPersonalBest && stats.bestStreak > 0 && (
                <span className="inline-block bg-warm-beige-light text-dark-charcoal text-sm font-semibold px-4 py-1.5 rounded-xl mt-2">
                  Best: {stats.bestStreak} days
                </span>
              )}
            </>
          )}
        </div>

        {/* Calendar */}
        <div className="bg-warm-gray rounded-xl p-4">
          <CalendarGrid
            year={currentMonth.getFullYear()}
            month={currentMonth.getMonth()}
            completedDates={completedDates}
            scheduledDays={habit.frequency}
            onDateClick={handleDateClick}
            onPreviousMonth={() => setCurrentMonth((m) => subMonths(m, 1))}
            onNextMonth={() => {
              const next = addMonths(currentMonth, 1);
              if (isBefore(startOfMonth(next), addMonths(startOfMonth(now), 1))) {
                setCurrentMonth(next);
              }
            }}
          />
        </div>

        {/* Stats */}
        {stats && (
          <div className="bg-warm-gray rounded-xl p-4">
            <h3 className="text-base font-medium text-dark-charcoal mb-4">
              Statistics
            </h3>
            <div className="flex justify-evenly">
              <div className="text-center">
                <p className="text-xl font-bold text-dark-charcoal">
                  {Math.round(stats.completionRate7Days * 100)}%
                </p>
                <p className="text-xs text-muted-charcoal">7 Days</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-dark-charcoal">
                  {Math.round(stats.completionRate30Days * 100)}%
                </p>
                <p className="text-xs text-muted-charcoal">30 Days</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-dark-charcoal">
                  {stats.totalCompletions}
                </p>
                <p className="text-xs text-muted-charcoal">Total</p>
              </div>
            </div>
          </div>
        )}

        {/* Delete */}
        <button
          onClick={() => setShowDeleteDialog(true)}
          className="w-full text-center text-warm-beige hover:text-dark-charcoal py-2 transition-colors"
        >
          Delete Habit
        </button>
      </div>

      {/* Delete confirmation */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 px-4">
          <div className="bg-off-white rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-lg font-medium text-dark-charcoal">Delete Habit</h3>
            <p className="text-sm text-muted-charcoal">
              Are you sure you want to delete this habit? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="px-4 py-2 text-sm text-muted-charcoal hover:text-dark-charcoal"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 text-sm text-warm-beige hover:text-dark-charcoal font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
