import { useMemo } from "react";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, subWeeks } from "date-fns";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Calendar, TrendingUp, Award, Target, Sparkles, ChevronRight } from "lucide-react";
import { Habit } from "../types";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";

interface WeeklyReviewProps {
  habits: Habit[];
}

export function WeeklyReview({ habits }: WeeklyReviewProps) {
  const weekStats = useMemo(() => {
    const now = new Date();
    const weekStart = startOfWeek(now);
    const weekEnd = endOfWeek(now);
    const daysInWeek = eachDayOfInterval({ start: weekStart, end: weekEnd });

    const dailyStats = daysInWeek.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const completedCount = habits.reduce((count, habit) => {
        const entry = habit.history?.find((h) => h.date === dateStr && h.completed);
        return entry ? count + 1 : count;
      }, 0);
      const totalHabits = habits.filter(h => !h.isPaused).length;
      return {
        date: dateStr,
        day: format(day, "EEE"),
        completed: completedCount,
        total: totalHabits,
        rate: totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0,
      };
    });

    const totalCompletions = dailyStats.reduce((sum, day) => sum + day.completed, 0);
    const avgCompletionRate = dailyStats.reduce((sum, day) => sum + day.rate, 0) / 7;
    const perfectDays = dailyStats.filter((day) => day.rate === 100 && day.total > 0).length;
    const bestDay = dailyStats.reduce((best, day) => 
      day.completed > best.completed ? day : best, dailyStats[0]
    );

    // Find most consistent habit
    const habitConsistency = habits.map((habit) => {
      const completedThisWeek = daysInWeek.filter((day) => {
        const dateStr = format(day, "yyyy-MM-dd");
        return habit.history?.some((h) => h.date === dateStr && h.completed);
      }).length;
      return { habit, completed: completedThisWeek };
    });
    const topHabit = habitConsistency.reduce((top, current) =>
      current.completed > top.completed ? current : top, habitConsistency[0]
    );

    // Find habits that need attention
    const strugglingHabits = habitConsistency
      .filter((h) => h.completed < 3 && !h.habit.isPaused)
      .sort((a, b) => a.completed - b.completed)
      .slice(0, 2);

    return {
      dailyStats,
      totalCompletions,
      avgCompletionRate,
      perfectDays,
      bestDay,
      topHabit,
      strugglingHabits,
      weekStart: format(weekStart, "MMM d"),
      weekEnd: format(weekEnd, "MMM d"),
    };
  }, [habits]);

  const getMotivationalMessage = () => {
    if (weekStats.avgCompletionRate >= 90) {
      return {
        title: "Outstanding Week! 🌟",
        message: "You're absolutely crushing it! Keep this incredible momentum going!",
        color: "text-chart-2",
      };
    } else if (weekStats.avgCompletionRate >= 70) {
      return {
        title: "Great Progress! 💪",
        message: "You're doing really well! Just a bit more consistency and you'll hit perfect!",
        color: "text-chart-3",
      };
    } else if (weekStats.avgCompletionRate >= 50) {
      return {
        title: "Solid Effort! 🎯",
        message: "You're on the right track! Every completion counts towards your goals!",
        color: "text-chart-1",
      };
    } else {
      return {
        title: "Keep Going! 🌱",
        message: "Every journey has its challenges. Tomorrow is a fresh start!",
        color: "text-chart-4",
      };
    }
  };

  const message = getMotivationalMessage();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-between" size="lg">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>Weekly Review</span>
          </div>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Week in Review</DialogTitle>
          <p className="text-sm text-muted-foreground">
            {weekStats.weekStart} - {weekStats.weekEnd}
          </p>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Motivational Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className={`p-4 bg-gradient-to-br from-primary/10 to-accent/20 border-none`}>
              <h3 className={`${message.color} mb-1`}>{message.title}</h3>
              <p className="text-sm text-muted-foreground">{message.message}</p>
            </Card>
          </motion.div>

          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-3 text-center bg-card">
              <div className="text-2xl text-foreground mb-1">{weekStats.totalCompletions}</div>
              <div className="text-xs text-muted-foreground">Total Completions</div>
            </Card>
            <Card className="p-3 text-center bg-card">
              <div className="text-2xl text-foreground mb-1">{weekStats.avgCompletionRate.toFixed(0)}%</div>
              <div className="text-xs text-muted-foreground">Avg Rate</div>
            </Card>
            <Card className="p-3 text-center bg-card">
              <div className="text-2xl text-foreground mb-1">{weekStats.perfectDays}</div>
              <div className="text-xs text-muted-foreground">Perfect Days</div>
            </Card>
          </div>

          {/* Daily Breakdown */}
          <Card className="p-4 bg-card">
            <h4 className="text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              This Week
            </h4>
            <div className="space-y-2">
              {weekStats.dailyStats.map((day, index) => (
                <motion.div
                  key={day.date}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 text-sm text-muted-foreground">{day.day}</div>
                  <div className="flex-1">
                    <Progress value={day.rate} className="h-2" />
                  </div>
                  <div className="w-12 text-sm text-foreground text-right">
                    {day.completed}/{day.total}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Top Habit */}
          {weekStats.topHabit && weekStats.topHabit.completed > 0 && (
            <Card className="p-4 bg-card">
              <h4 className="text-foreground mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-chart-3" />
                Most Consistent
              </h4>
              <div className="flex items-center gap-3">
                <div className="text-2xl">{weekStats.topHabit.habit.icon || "🎯"}</div>
                <div className="flex-1">
                  <p className="text-foreground">{weekStats.topHabit.habit.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {weekStats.topHabit.completed} times this week
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Struggling Habits */}
          {weekStats.strugglingHabits.length > 0 && (
            <Card className="p-4 bg-card">
              <h4 className="text-foreground mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-chart-1" />
                Needs Your Attention
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                These habits could use a little extra focus this week:
              </p>
              <div className="space-y-2">
                {weekStats.strugglingHabits.map((item) => (
                  <div key={item.habit.id} className="flex items-center gap-2 text-sm">
                    <span className="text-lg">{item.habit.icon || "🎯"}</span>
                    <span className="text-foreground">{item.habit.name}</span>
                    <span className="text-muted-foreground ml-auto">
                      {item.completed}/7 days
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Encouragement */}
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex gap-3">
              <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-foreground mb-1">Keep Growing!</h4>
                <p className="text-sm text-muted-foreground">
                  {weekStats.avgCompletionRate >= 70
                    ? "You're building incredible momentum. Stay consistent and watch your habits transform your life!"
                    : weekStats.bestDay.completed > 0
                    ? `You showed great strength on ${weekStats.bestDay.day}! Bring that energy into next week!`
                    : "Remember, progress isn't always linear. Each day is a new opportunity to start fresh!"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
