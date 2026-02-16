import { format, startOfWeek, addDays, isAfter, isSameDay } from 'date-fns';

interface WeekDayStripProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export default function WeekDayStrip({ selectedDate, onDateSelect }: WeekDayStripProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 0 });
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="flex justify-between px-4 py-2">
      {days.map((date) => {
        const isSelected = isSameDay(date, selectedDate);
        const isToday = isSameDay(date, today);
        const isFuture = isAfter(date, today);

        return (
          <button
            key={date.toISOString()}
            onClick={() => !isFuture && onDateSelect(date)}
            disabled={isFuture}
            className={`flex flex-col items-center gap-1 w-10 py-2 rounded-xl transition-all duration-200
              ${isSelected ? 'bg-warm-beige-light' : ''}
              ${isFuture ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <span className="text-xs text-medium-gray">
              {format(date, 'EEE').charAt(0)}
            </span>
            <span
              className={`text-sm font-medium w-8 h-8 flex items-center justify-center rounded-full
                ${isSelected ? 'bg-warm-beige text-white' : ''}
                ${isToday && !isSelected ? 'ring-2 ring-warm-beige' : ''}
                ${!isSelected ? 'text-dark-charcoal' : ''}
              `}
            >
              {format(date, 'd')}
            </span>
          </button>
        );
      })}
    </div>
  );
}
