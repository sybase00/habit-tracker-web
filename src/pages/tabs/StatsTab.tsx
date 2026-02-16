import type { Habit, HabitStats, WeeklySummary } from '../../models/types';

interface StatsTabProps {
  habits: Habit[];
  habitStats: Record<number, HabitStats>;
  weeklySummary: WeeklySummary;
  onHabitClick: (id: number) => void;
}

export default function StatsTab({
  habits,
  habitStats,
  weeklySummary,
  onHabitClick,
}: StatsTabProps) {
  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-lg text-dark-charcoal">No stats yet</p>
        <p className="text-sm text-muted-charcoal mt-2">
          Add habits and start tracking to see your statistics
        </p>
      </div>
    );
  }

  const allStats = habits.map((h) => habitStats[h.id]).filter(Boolean);
  const avg7Day =
    allStats.length > 0
      ? allStats.reduce((sum, s) => sum + s.completionRate7Days, 0) / allStats.length
      : 0;
  const avg7DayPrev =
    allStats.length > 0
      ? allStats.reduce((sum, s) => sum + s.completionRate7DaysPrevious, 0) / allStats.length
      : 0;
  const avg30Day =
    allStats.length > 0
      ? allStats.reduce((sum, s) => sum + s.completionRate30Days, 0) / allStats.length
      : 0;
  const totalCompletions = allStats.reduce((sum, s) => sum + s.totalCompletions, 0);

  const diff = weeklySummary.completionsThisWeek - weeklySummary.completionsLastWeek;
  let comparisonText: string;
  if (weeklySummary.completionsLastWeek === 0 && weeklySummary.completionsThisWeek > 0) {
    comparisonText = "You're off to a great start!";
  } else if (diff > 0) {
    comparisonText = `Up from ${weeklySummary.completionsLastWeek} last week`;
  } else if (diff === 0 && weeklySummary.completionsThisWeek > 0) {
    comparisonText = "Matching last week's pace";
  } else if (diff < 0) {
    comparisonText = `Last week you had ${weeklySummary.completionsLastWeek}`;
  } else {
    comparisonText = 'Start completing habits to see your progress';
  }

  return (
    <div className="space-y-3 p-4 pb-8">
      {/* Weekly Mini-Wins */}
      <div className="bg-sage-light rounded-2xl p-5">
        <h3 className="text-base font-semibold text-dark-charcoal">This Week</h3>
        <p className="text-sm text-dark-charcoal mt-2">
          You completed {weeklySummary.completionsThisWeek} habits
          {weeklySummary.daysActiveThisWeek > 0 &&
            ` across ${weeklySummary.daysActiveThisWeek} days`}
        </p>
        <p className="text-sm text-muted-charcoal mt-1">{comparisonText}</p>
      </div>

      {/* Overall Consistency */}
      <div className="bg-warm-beige-light rounded-2xl p-5">
        <h3 className="text-base font-semibold text-dark-charcoal">
          Overall Consistency
        </h3>
        <div className="flex justify-evenly mt-4">
          <StatItem
            label="7-day"
            value={`${Math.round(avg7Day * 100)}%`}
            trend={trendArrow(avg7Day, avg7DayPrev)}
          />
          <StatItem label="30-day" value={`${Math.round(avg30Day * 100)}%`} />
          <StatItem label="Total" value={`${totalCompletions}`} />
        </div>
      </div>

      {/* Per Habit */}
      <h3 className="text-base font-medium text-dark-charcoal pt-2">Per Habit</h3>
      {habits.map((habit) => {
        const stats = habitStats[habit.id];
        const streakText =
          stats && stats.currentStreak > 0
            ? `${stats.currentStreak} days and counting...`
            : 'No active streak';
        const rateText = stats ? formatRate(stats) : '—';
        const trend = stats
          ? trendArrow(stats.completionRate7Days, stats.completionRate7DaysPrevious)
          : null;

        return (
          <div
            key={habit.id}
            onClick={() => onHabitClick(habit.id)}
            className="flex items-center gap-3 p-4 rounded-xl bg-warm-gray cursor-pointer hover:bg-light-gray transition-colors"
          >
            <span className="text-2xl">{habit.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark-charcoal">{habit.name}</p>
              {stats && (
                <p className="text-xs text-muted-charcoal mt-0.5">{streakText}</p>
              )}
            </div>
            {stats && (
              <div className="flex items-center gap-1">
                <span className="text-base font-bold text-soft-sage">{rateText}</span>
                {trend && (
                  <span
                    className={`text-sm font-bold ${
                      trend === '↑' ? 'text-soft-sage' : 'text-medium-gray'
                    }`}
                  >
                    {trend}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function trendArrow(current: number, previous: number): string | null {
  const diff = current - previous;
  if (diff > 0.01) return '↑';
  if (diff < -0.01) return '↓';
  return null;
}

function formatRate(stats: HabitStats): string {
  if (stats.completionRate7Days >= 0.5) {
    return `${Math.round(stats.completionRate7Days * 100)}%`;
  }
  return `${stats.completedDays7} of ${stats.scheduledDays7} days`;
}

function StatItem({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend?: string | null;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1">
        <span className="text-xl font-bold text-dark-charcoal">{value}</span>
        {trend && (
          <span
            className={`text-base font-bold ${
              trend === '↑' ? 'text-soft-sage' : 'text-medium-gray'
            }`}
          >
            {trend}
          </span>
        )}
      </div>
      <span className="text-xs text-muted-charcoal">{label}</span>
    </div>
  );
}
