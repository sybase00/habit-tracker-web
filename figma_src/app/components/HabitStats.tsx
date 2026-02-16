import { useMemo } from "react";
import { format, parseISO, startOfWeek, endOfWeek, eachDayOfInterval, differenceInDays } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Card } from "./ui/card";
import { TrendingUp, Award, Target, Calendar, Flame, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

interface HabitHistoryEntry {
  date: string;
  completed: boolean;
  isRestDay?: boolean;
  note?: string;
}

interface Habit {
  id: string;
  name: string;
  icon?: string;
  difficulty?: "easy" | "medium" | "hard";
  streak: number;
  history?: HabitHistoryEntry[];
}

interface HabitStatsProps {
  habit: Habit;
  open: boolean;
  onClose: () => void;
}

export function HabitStats({ habit, open, onClose }: HabitStatsProps) {
  const stats = useMemo(() => {
    const history = habit.history || [];
    const completions = history.filter((h) => h.completed);
    const totalCompletions = completions.length;
    
    // Calculate completion rate
    if (history.length === 0) {
      return {
        totalCompletions: 0,
        completionRate: 0,
        currentStreak: habit.streak,
        longestStreak: habit.streak,
        totalDays: 0,
        bestDay: null,
        recentNotes: [],
        weeklyBreakdown: [],
        restDays: 0,
      };
    }

    // Calculate longest streak
    const sortedDates = completions
      .map((h) => h.date)
      .sort();
    
    let longestStreak = 0;
    let currentStreakCalc = 1;
    
    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = parseISO(sortedDates[i - 1]);
      const currDate = parseISO(sortedDates[i]);
      const diff = differenceInDays(currDate, prevDate);
      
      if (diff === 1) {
        currentStreakCalc++;
        longestStreak = Math.max(longestStreak, currentStreakCalc);
      } else {
        currentStreakCalc = 1;
      }
    }
    longestStreak = Math.max(longestStreak, currentStreakCalc);

    // Find best day of week
    const dayCount: Record<number, number> = {};
    completions.forEach((entry) => {
      const dayOfWeek = parseISO(entry.date).getDay();
      dayCount[dayOfWeek] = (dayCount[dayOfWeek] || 0) + 1;
    });
    
    const bestDayNum = Object.entries(dayCount).reduce(
      (best, [day, count]) => (count > best.count ? { day: parseInt(day), count } : best),
      { day: 0, count: 0 }
    );
    
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const bestDay = bestDayNum.count > 0 ? dayNames[bestDayNum.day] : null;

    // Recent notes
    const recentNotes = history
      .filter((h) => h.note)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5);

    // Weekly breakdown (last 7 days)
    const today = new Date();
    const last7Days = eachDayOfInterval({
      start: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000),
      end: today,
    });
    
    const weeklyBreakdown = last7Days.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const entry = history.find((h) => h.date === dateStr);
      return {
        day: format(day, "EEE"),
        date: dateStr,
        completed: entry?.completed || false,
        isRestDay: entry?.isRestDay || false,
      };
    });

    const restDays = history.filter((h) => h.isRestDay).length;
    const completionRate = (totalCompletions / Math.max(history.length - restDays, 1)) * 100;

    return {
      totalCompletions,
      completionRate,
      currentStreak: habit.streak,
      longestStreak,
      totalDays: history.length,
      bestDay,
      recentNotes,
      weeklyBreakdown,
      restDays,
    };
  }, [habit]);

  const xpPerCompletion = habit.difficulty === "hard" ? 25 : habit.difficulty === "medium" ? 15 : 10;
  const totalXP = stats.totalCompletions * xpPerCompletion;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">{habit.icon || "🎯"}</span>
            {habit.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 bg-gradient-to-br from-chart-2/20 to-chart-2/10">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-chart-2" />
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
              <div className="text-2xl text-foreground">{stats.totalCompletions}</div>
              <div className="text-xs text-muted-foreground">completions</div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-chart-1/20 to-chart-1/10">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-chart-1" />
                <div className="text-xs text-muted-foreground">Rate</div>
              </div>
              <div className="text-2xl text-foreground">{stats.completionRate.toFixed(0)}%</div>
              <div className="text-xs text-muted-foreground">completion</div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-chart-3/20 to-chart-3/10">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-chart-3" />
                <div className="text-xs text-muted-foreground">Current</div>
              </div>
              <div className="text-2xl text-foreground">{stats.currentStreak}</div>
              <div className="text-xs text-muted-foreground">day streak</div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-chart-4/20 to-chart-4/10">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-chart-4" />
                <div className="text-xs text-muted-foreground">Best</div>
              </div>
              <div className="text-2xl text-foreground">{stats.longestStreak}</div>
              <div className="text-xs text-muted-foreground">longest streak</div>
            </Card>
          </div>

          {/* XP Earned */}
          <Card className="p-4 bg-primary/5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Total XP Earned</div>
                <div className="text-2xl text-primary">{totalXP} XP</div>
              </div>
              <BarChart3 className="w-8 h-8 text-primary/50" />
            </div>
          </Card>

          {/* Weekly Breakdown */}
          <Card className="p-4">
            <h4 className="text-foreground mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Last 7 Days
            </h4>
            <div className="space-y-2">
              {stats.weeklyBreakdown.map((day, index) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-12 text-sm text-muted-foreground">{day.day}</div>
                  <div className="flex-1">
                    <div
                      className={`h-8 rounded flex items-center px-3 text-sm ${
                        day.completed
                          ? "bg-chart-2/20 text-chart-2"
                          : day.isRestDay
                          ? "bg-chart-1/20 text-chart-1"
                          : "bg-muted/30 text-muted-foreground"
                      }`}
                    >
                      {day.completed ? "✓ Completed" : day.isRestDay ? "😌 Rest Day" : "—"}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Insights */}
          {stats.bestDay && (
            <Card className="p-4 bg-gradient-to-r from-primary/10 to-accent/10">
              <h4 className="text-foreground mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Insight
              </h4>
              <p className="text-sm text-muted-foreground">
                You complete this habit most on <span className="text-foreground font-medium">{stats.bestDay}s</span>! 
                Try to maintain that momentum on other days too.
              </p>
            </Card>
          )}

          {/* Recent Notes */}
          {stats.recentNotes.length > 0 && (
            <Card className="p-4">
              <h4 className="text-foreground mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Recent Notes
              </h4>
              <div className="space-y-2">
                {stats.recentNotes.map((entry) => (
                  <div key={entry.date} className="text-sm">
                    <div className="text-muted-foreground text-xs mb-1">
                      {format(parseISO(entry.date), "MMM d, yyyy")}
                    </div>
                    <div className="text-foreground bg-muted/30 rounded p-2">
                      {entry.note}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Rest Days Info */}
          {stats.restDays > 0 && (
            <div className="text-xs text-muted-foreground text-center">
              {stats.restDays} rest day{stats.restDays !== 1 ? "s" : ""} taken
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}