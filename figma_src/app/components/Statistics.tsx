import { useMemo, useState } from "react";
import { format, subDays, startOfWeek, addDays, parseISO, addMonths, subMonths } from "date-fns";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Trophy, Target, TrendingUp, Award, Zap, Star } from "lucide-react";
import { motion } from "motion/react";
import { MonthlyCalendar } from "./MonthlyCalendar";

interface Habit {
  id: string;
  name: string;
  color: string;
  streak: number;
  completedToday: boolean;
  lastCompleted: string | null;
  history?: { date: string; completed: boolean }[];
}

interface UserStats {
  totalXP: number;
  level: number;
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
}

interface StatisticsProps {
  habits: Habit[];
  userStats: UserStats;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  target?: number;
}

export function Statistics({ habits, userStats }: StatisticsProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleMonthChange = (direction: "prev" | "next") => {
    setCurrentMonth((prev) =>
      direction === "next" ? addMonths(prev, 1) : subMonths(prev, 1)
    );
  };

  // Calculate achievements
  const achievements: Achievement[] = useMemo(() => {
    const totalCompletions = userStats.totalCompletions;
    const longestStreak = userStats.longestStreak;
    const habitCount = habits.length;

    return [
      {
        id: "first-habit",
        title: "Getting Started",
        description: "Create your first habit",
        icon: "🌱",
        unlocked: habitCount >= 1,
      },
      {
        id: "habit-collector",
        title: "Habit Collector",
        description: "Create 5 habits",
        icon: "📚",
        unlocked: habitCount >= 5,
        progress: habitCount,
        target: 5,
      },
      {
        id: "first-check",
        title: "First Steps",
        description: "Complete your first habit",
        icon: "✨",
        unlocked: totalCompletions >= 1,
      },
      {
        id: "dedicated",
        title: "Dedicated",
        description: "Complete 10 habits",
        icon: "💪",
        unlocked: totalCompletions >= 10,
        progress: totalCompletions,
        target: 10,
      },
      {
        id: "committed",
        title: "Committed",
        description: "Complete 50 habits",
        icon: "🎯",
        unlocked: totalCompletions >= 50,
        progress: totalCompletions,
        target: 50,
      },
      {
        id: "streak-starter",
        title: "Streak Starter",
        description: "Reach a 3-day streak",
        icon: "🔥",
        unlocked: longestStreak >= 3,
        progress: longestStreak,
        target: 3,
      },
      {
        id: "on-fire",
        title: "On Fire!",
        description: "Reach a 7-day streak",
        icon: "🚀",
        unlocked: longestStreak >= 7,
        progress: longestStreak,
        target: 7,
      },
      {
        id: "unstoppable",
        title: "Unstoppable",
        description: "Reach a 30-day streak",
        icon: "⚡",
        unlocked: longestStreak >= 30,
        progress: longestStreak,
        target: 30,
      },
    ];
  }, [habits.length, userStats]);

  // Calculate level progress
  const xpForNextLevel = userStats.level * 100;
  const currentLevelXP = userStats.totalXP - (userStats.level - 1) * 100;
  const levelProgress = (currentLevelXP / xpForNextLevel) * 100;

  // Calculate completion rate for last 7 days
  const last7Days = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = format(subDays(new Date(), i), "yyyy-MM-dd");
      const dayHabits = habits.map((habit) => {
        const historyEntry = habit.history?.find((h) => h.date === date);
        return historyEntry?.completed || false;
      });
      const completed = dayHabits.filter(Boolean).length;
      const total = habits.length;
      days.push({
        date,
        day: format(subDays(new Date(), i), "EEE"),
        completed,
        total,
        rate: total > 0 ? (completed / total) * 100 : 0,
      });
    }
    return days;
  }, [habits]);

  const weeklyCompletionRate =
    last7Days.reduce((sum, day) => sum + day.rate, 0) / 7;

  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const totalAchievements = achievements.length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      {/* Level Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/20 border-none">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-foreground">Level {userStats.level}</h3>
                <p className="text-sm text-muted-foreground">
                  {currentLevelXP} / {xpForNextLevel} XP
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl text-primary">{userStats.totalXP}</div>
              <div className="text-xs text-muted-foreground">Total XP</div>
            </div>
          </div>
          <Progress value={levelProgress} className="h-2" />
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-4 bg-card border-border">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-chart-1" />
              <p className="text-sm text-muted-foreground">Completions</p>
            </div>
            <p className="text-2xl text-foreground">{userStats.totalCompletions}</p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="p-4 bg-card border-border">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-chart-2" />
              <p className="text-sm text-muted-foreground">Current Streak</p>
            </div>
            <p className="text-2xl text-foreground">
              {userStats.currentStreak} {userStats.currentStreak === 1 ? "day" : "days"}
            </p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4 bg-card border-border">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-chart-3" />
              <p className="text-sm text-muted-foreground">Best Streak</p>
            </div>
            <p className="text-2xl text-foreground">
              {userStats.longestStreak} {userStats.longestStreak === 1 ? "day" : "days"}
            </p>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="p-4 bg-card border-border">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-chart-4" />
              <p className="text-sm text-muted-foreground">Weekly Rate</p>
            </div>
            <p className="text-2xl text-foreground">{weeklyCompletionRate.toFixed(0)}%</p>
          </Card>
        </motion.div>
      </div>

      {/* Monthly Calendar - NEW */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <MonthlyCalendar
          habits={habits}
          currentMonth={currentMonth}
          onMonthChange={handleMonthChange}
        />
      </motion.div>

      {/* Weekly Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-foreground" />
            <h3 className="text-foreground">Last 7 Days</h3>
          </div>
          <div className="flex justify-between gap-2">
            {last7Days.map((day, index) => (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs text-muted-foreground">{day.day}</div>
                <motion.div
                  className="w-full h-20 rounded-lg bg-muted relative overflow-hidden"
                  initial={{ height: 0 }}
                  animate={{ height: 80 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <motion.div
                    className="absolute bottom-0 w-full rounded-lg"
                    style={{
                      backgroundColor:
                        day.rate >= 75
                          ? "#a8c9a8"
                          : day.rate >= 50
                          ? "#f3c5a8"
                          : day.rate > 0
                          ? "#e8c1c1"
                          : "#e0e0e0",
                    }}
                    initial={{ height: "0%" }}
                    animate={{ height: `${day.rate}%` }}
                    transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                  />
                </motion.div>
                <div className="text-xs text-foreground">
                  {day.completed}/{day.total}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-foreground" />
              <h3 className="text-foreground">Achievements</h3>
            </div>
            <div className="text-sm text-muted-foreground">
              {unlockedAchievements.length}/{totalAchievements}
            </div>
          </div>
          <div className="grid gap-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  achievement.unlocked
                    ? "bg-accent/30"
                    : "bg-muted/30 opacity-60"
                }`}
              >
                <div className="text-3xl flex-shrink-0">{achievement.icon}</div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-foreground truncate">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                  {!achievement.unlocked &&
                    achievement.progress !== undefined &&
                    achievement.target !== undefined && (
                      <div className="mt-2">
                        <Progress
                          value={(achievement.progress / achievement.target) * 100}
                          className="h-1"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          {achievement.progress} / {achievement.target}
                        </p>
                      </div>
                    )}
                </div>
                {achievement.unlocked && (
                  <div className="text-primary flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}