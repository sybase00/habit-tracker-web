import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, startOfWeek, endOfWeek } from "date-fns";
import { Card } from "./ui/card";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

interface HabitHistoryEntry {
  date: string;
  completed: boolean;
}

interface Habit {
  id: string;
  history?: HabitHistoryEntry[];
}

interface MonthlyCalendarProps {
  habits: Habit[];
  currentMonth: Date;
  onMonthChange: (direction: "prev" | "next") => void;
}

export function MonthlyCalendar({ habits, currentMonth, onMonthChange }: MonthlyCalendarProps) {
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);

    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return days.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const completedCount = habits.reduce((count, habit) => {
        const entry = habit.history?.find((h) => h.date === dateStr && h.completed);
        return entry ? count + 1 : count;
      }, 0);

      const totalHabits = habits.length;
      const completionRate = totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0;

      return {
        date: day,
        dateStr,
        isCurrentMonth: isSameMonth(day, currentMonth),
        completedCount,
        totalHabits,
        completionRate,
      };
    });
  }, [currentMonth, habits]);

  const getIntensityColor = (rate: number) => {
    if (rate === 0) return "bg-muted";
    if (rate < 30) return "bg-chart-5/30";
    if (rate < 60) return "bg-chart-3/40";
    if (rate < 100) return "bg-chart-2/50";
    return "bg-chart-2/80";
  };

  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <Card className="p-4 bg-card border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-foreground" />
          <h3 className="text-foreground">{format(currentMonth, "MMMM yyyy")}</h3>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onMonthChange("prev")}
            className="h-8 w-8"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onMonthChange("next")}
            className="h-8 w-8"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs text-muted-foreground font-medium h-6 flex items-center justify-center"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => (
          <motion.div
            key={day.dateStr}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.01 }}
            className="relative group"
          >
            <div
              className={`
                aspect-square rounded-md flex flex-col items-center justify-center text-xs
                ${getIntensityColor(day.completionRate)}
                ${!day.isCurrentMonth ? "opacity-30" : ""}
                ${day.dateStr === format(new Date(), "yyyy-MM-dd") ? "ring-2 ring-primary" : ""}
                transition-all hover:scale-110 cursor-pointer
              `}
            >
              <span className={day.isCurrentMonth ? "text-foreground" : "text-muted-foreground"}>
                {format(day.date, "d")}
              </span>
            </div>
            
            {/* Tooltip */}
            {day.isCurrentMonth && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <div className="bg-popover text-popover-foreground px-2 py-1 rounded text-xs whitespace-nowrap shadow-lg border border-border">
                  {format(day.date, "MMM d")}: {day.completedCount}/{day.totalHabits}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-muted" />
          <div className="w-4 h-4 rounded bg-chart-5/30" />
          <div className="w-4 h-4 rounded bg-chart-3/40" />
          <div className="w-4 h-4 rounded bg-chart-2/50" />
          <div className="w-4 h-4 rounded bg-chart-2/80" />
        </div>
        <span>More</span>
      </div>
    </Card>
  );
}
