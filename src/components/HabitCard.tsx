import type { HabitWithCompletion } from '../models/types';

interface HabitCardProps {
  habitWithCompletion: HabitWithCompletion;
  currentStreak: number;
  onToggle: () => void;
  onClick: () => void;
}

export default function HabitCard({
  habitWithCompletion,
  currentStreak,
  onToggle,
  onClick,
}: HabitCardProps) {
  const { habit, isCompleted } = habitWithCompletion;

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-colors duration-200 ${
        isCompleted ? 'bg-sage-light' : 'bg-warm-gray'
      }`}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${
          isCompleted
            ? 'bg-soft-sage border-soft-sage text-white'
            : 'border-medium-gray hover:border-warm-beige'
        }`}
      >
        {isCompleted && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6L5 9L10 3"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <span className="text-xl">{habit.emoji}</span>

      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium text-dark-charcoal truncate block">
          {habit.name}
        </span>
      </div>

      {currentStreak > 0 && (
        <span className="text-xs text-warm-beige font-bold">
          ⚡{currentStreak}
        </span>
      )}
    </div>
  );
}
