import { differenceInMonths } from 'date-fns';

interface LifeInMonthsProps {
  userName: string;
  birthday: string; // "YYYY-MM-DD" or ""
}

const COLS = 36;
const ROWS = 30;
const TOTAL_MONTHS = COLS * ROWS; // 1080

export default function LifeInMonths({ userName, birthday }: LifeInMonthsProps) {
  if (!birthday) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-lg text-dark-charcoal">Set your birthday in settings</p>
        <p className="text-sm text-muted-charcoal mt-2">
          to see your life visualized in months
        </p>
      </div>
    );
  }

  const birthDate = new Date(birthday + 'T00:00:00');
  const now = new Date();
  const monthsLived = Math.max(0, differenceInMonths(now, birthDate));
  const yearsLived = Math.floor(monthsLived / 12);
  const remainingMonths = monthsLived % 12;

  return (
    <div className="flex flex-col items-center p-4 gap-4">
      <div className="text-center">
        <h2 className="text-lg font-medium text-dark-charcoal">
          {userName ? `${userName}'s Life in Months` : 'Your Life in Months'}
        </h2>
        <p className="text-sm text-muted-charcoal mt-1">
          {monthsLived} of {TOTAL_MONTHS} months
          {' · '}
          {yearsLived}y {remainingMonths}m
        </p>
      </div>

      <div
        className="grid gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
      >
        {Array.from({ length: TOTAL_MONTHS }, (_, i) => {
          const isPast = i < monthsLived;
          const isCurrent = i === monthsLived;

          let bg: string;
          if (isCurrent) {
            bg = 'bg-warm-beige';
          } else if (isPast) {
            bg = 'bg-soft-sage';
          } else {
            bg = 'bg-light-gray';
          }

          return (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${bg} transition-colors duration-200`}
            />
          );
        })}
      </div>
    </div>
  );
}
