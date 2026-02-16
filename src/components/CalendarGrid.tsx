import { format, getDaysInMonth, isAfter, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStreakMap } from '../hooks/useStreak';

const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MILESTONE_DAYS = new Set([7, 14, 21, 30]);

interface CalendarGridProps {
  year: number;
  month: number; // 0-indexed
  completedDates: Set<string>;
  scheduledDays: number[];
  onDateClick: (date: Date) => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
}

export default function CalendarGrid({
  year,
  month,
  completedDates,
  scheduledDays,
  onDateClick,
  onPreviousMonth,
  onNextMonth,
}: CalendarGridProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const streakMap = useStreakMap(completedDates, scheduledDays, year, month);

  const daysInMonth = getDaysInMonth(new Date(year, month));
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
  const rows = totalCells / 7;

  const monthLabel = format(new Date(year, month), 'MMMM yyyy');

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between py-2">
        <button onClick={onPreviousMonth} className="p-1 text-dark-charcoal hover:text-muted-charcoal">
          <ChevronLeft size={20} />
        </button>
        <span className="text-base font-medium text-dark-charcoal">{monthLabel}</span>
        <button onClick={onNextMonth} className="p-1 text-dark-charcoal hover:text-muted-charcoal">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((d, i) => (
          <div key={i} className="text-center text-xs text-medium-gray py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar cells */}
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="grid grid-cols-7">
          {Array.from({ length: 7 }, (_, col) => {
            const cellIndex = row * 7 + col;
            const dayNumber = cellIndex - firstDayOfWeek + 1;

            if (dayNumber < 1 || dayNumber > daysInMonth) {
              return <div key={col} className="aspect-square" />;
            }

            const date = new Date(year, month, dayNumber);
            const dateStr = format(date, 'yyyy-MM-dd');
            const dayOfWeek = date.getDay();
            const isScheduled = scheduledDays.includes(dayOfWeek);
            const isCompleted = completedDates.has(dateStr);
            const isFuture = isAfter(date, today);
            const isToday = isSameDay(date, today);
            const streak = streakMap.get(dateStr) ?? 0;
            const isMilestone = MILESTONE_DAYS.has(streak);

            return (
              <CalendarDay
                key={col}
                day={dayNumber}
                isCompleted={isCompleted}
                isScheduled={isScheduled}
                isFuture={isFuture}
                isToday={isToday}
                streakLength={streak}
                isMilestone={isMilestone}
                onClick={() => !isFuture && onDateClick(date)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function streakColor(streakLength: number): string {
  // Interpolate from sage-light (#E8F0E5) to soft-sage (#B5C4B1)
  const fraction = (Math.min(Math.max(streakLength, 1), 10) - 1) / 9;
  const r = Math.round(0xe8 + (0xb5 - 0xe8) * fraction);
  const g = Math.round(0xf0 + (0xc4 - 0xf0) * fraction);
  const b = Math.round(0xe5 + (0xb1 - 0xe5) * fraction);
  return `rgb(${r}, ${g}, ${b})`;
}

function CalendarDay({
  day,
  isCompleted,
  isScheduled,
  isFuture,
  isToday,
  streakLength,
  isMilestone,
  onClick,
}: {
  day: number;
  isCompleted: boolean;
  isScheduled: boolean;
  isFuture: boolean;
  isToday: boolean;
  streakLength: number;
  isMilestone: boolean;
  onClick: () => void;
}) {
  let bgColor: string;
  if (isCompleted) {
    bgColor = streakColor(streakLength);
  } else if (isFuture) {
    bgColor = 'rgba(232, 228, 223, 0.3)';
  } else if (isScheduled) {
    bgColor = 'rgba(237, 231, 223, 0.5)';
  } else {
    bgColor = 'rgba(224, 224, 224, 0.3)';
  }

  let textColor: string;
  if (isCompleted && streakLength >= 5) {
    textColor = '#FFFFFF';
  } else if (isFuture) {
    textColor = '#9E9E9E';
  } else {
    textColor = '#333333';
  }

  return (
    <div
      onClick={onClick}
      className={`aspect-square p-0.5 ${!isFuture ? 'cursor-pointer' : ''}`}
    >
      <div
        className="w-full h-full rounded-full flex flex-col items-center justify-center transition-colors duration-200"
        style={{ backgroundColor: bgColor }}
      >
        <span className="text-xs leading-none" style={{ color: textColor }}>
          {day}
        </span>
        {(isToday || (isMilestone && isCompleted)) && (
          <div className="w-1 h-1 rounded-full bg-warm-beige mt-0.5" />
        )}
      </div>
    </div>
  );
}
