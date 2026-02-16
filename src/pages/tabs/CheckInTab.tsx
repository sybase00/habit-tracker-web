import { LayoutGrid, List } from 'lucide-react';
import type { HabitWithCompletion, HabitStats } from '../../models/types';
import WeekDayStrip from '../../components/WeekDayStrip';
import CircularProgress from '../../components/CircularProgress';
import HabitCircleButton from '../../components/HabitCircleButton';
import HabitCard from '../../components/HabitCard';

interface CheckInTabProps {
  habits: HabitWithCompletion[];
  completedCount: number;
  totalCount: number;
  selectedDate: Date;
  isCompactView: boolean;
  habitStats: Record<number, HabitStats>;
  onDateSelect: (date: Date) => void;
  onToggleCompletion: (habitId: number) => void;
  onToggleCompactView: () => void;
  onHabitClick: (habitId: number) => void;
}

export default function CheckInTab({
  habits,
  completedCount,
  totalCount,
  selectedDate,
  isCompactView,
  habitStats,
  onDateSelect,
  onToggleCompletion,
  onToggleCompactView,
  onHabitClick,
}: CheckInTabProps) {
  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <WeekDayStrip selectedDate={selectedDate} onDateSelect={onDateSelect} />
        <div className="mt-16">
          <p className="text-lg text-dark-charcoal">No habits for today</p>
          <p className="text-sm text-muted-charcoal mt-2">
            Add habits in the Habits tab to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <WeekDayStrip selectedDate={selectedDate} onDateSelect={onDateSelect} />

      {/* Progress + view toggle */}
      <div className="flex items-center justify-between px-4">
        <CircularProgress completed={completedCount} total={totalCount} />
        <button
          onClick={onToggleCompactView}
          className="p-2 text-medium-gray hover:text-dark-charcoal transition-colors"
        >
          {isCompactView ? <LayoutGrid size={20} /> : <List size={20} />}
        </button>
      </div>

      {/* Habit list */}
      {isCompactView ? (
        <div className="space-y-2 px-4 pb-4">
          {habits.map((h) => (
            <HabitCard
              key={h.habit.id}
              habitWithCompletion={h}
              currentStreak={habitStats[h.habit.id]?.currentStreak ?? 0}
              onToggle={() => onToggleCompletion(h.habit.id)}
              onClick={() => onHabitClick(h.habit.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6 pb-4">
          {habits.map((h) => (
            <HabitCircleButton
              key={h.habit.id}
              habitWithCompletion={h}
              currentStreak={habitStats[h.habit.id]?.currentStreak ?? 0}
              onComplete={() => onToggleCompletion(h.habit.id)}
              onCardClick={() => onHabitClick(h.habit.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
