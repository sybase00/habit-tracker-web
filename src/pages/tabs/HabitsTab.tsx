import { Plus } from 'lucide-react';
import type { Habit } from '../../models/types';

interface HabitsTabProps {
  habits: Habit[];
  onHabitClick: (id: number) => void;
  onAddClick: () => void;
}

export default function HabitsTab({ habits, onHabitClick, onAddClick }: HabitsTabProps) {
  return (
    <div className="relative h-full">
      {habits.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <p className="text-lg text-dark-charcoal">No habits yet</p>
          <p className="text-sm text-muted-charcoal mt-2">
            Tap the + button to add your first habit
          </p>
        </div>
      ) : (
        <div className="space-y-2 p-4">
          {habits.map((habit) => (
            <div
              key={habit.id}
              onClick={() => onHabitClick(habit.id)}
              className="flex items-center gap-3 p-4 rounded-xl bg-warm-gray cursor-pointer hover:bg-light-gray transition-colors duration-200"
            >
              <span className="text-2xl">{habit.emoji}</span>
              <span className="text-sm font-medium text-dark-charcoal flex-1 truncate">
                {habit.name}
              </span>
              <span className="text-xs text-medium-gray">
                {habit.frequency.length === 7
                  ? 'Every day'
                  : `${habit.frequency.length} days/week`}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* FAB */}
      <button
        onClick={onAddClick}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-warm-beige text-white shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}
