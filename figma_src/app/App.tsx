import { useState, useEffect, useMemo } from "react";
import { format, parseISO, differenceInDays } from "date-fns";
import { HabitCard } from "./components/HabitCard";
import { AddHabitDialog } from "./components/AddHabitDialog";
import { Statistics } from "./components/Statistics";
import { Settings } from "./components/Settings";
import { BottomNav } from "./components/BottomNav";
import { ConfettiEffect } from "./components/ConfettiEffect";
import { MotivationalBanner } from "./components/MotivationalBanner";
import { QuickNote } from "./components/QuickNote";
import { WeeklyReview } from "./components/WeeklyReview";
import { Card } from "./components/ui/card";
import { Trophy, Sunrise, Sun, Sunset, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Habit, UserStats, AppSettings, TimeOfDay, MOTIVATIONAL_QUOTES, THEMES } from "./types";

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [userStats, setUserStats] = useState<UserStats>({
    totalXP: 0,
    level: 1,
    totalCompletions: 0,
    currentStreak: 0,
    longestStreak: 0,
    perfectDayStreak: 0,
    streakFreezesUsed: 0,
    lastFreezeMonth: "",
  });
  const [settings, setSettings] = useState<AppSettings>({
    theme: "lavender",
    soundEnabled: true,
    notificationsEnabled: false,
    showArchivedHabits: false,
    motivationalQuotes: true,
  });
  const [activeTab, setActiveTab] = useState<"home" | "stats" | "settings">("home");
  const [showConfetti, setShowConfetti] = useState(false);
  const [pendingNote, setPendingNote] = useState<{ habitId: string; habitName: string } | null>(null);
  const [dailyQuote, setDailyQuote] = useState("");
  const today = format(new Date(), "yyyy-MM-dd");

  // Apply theme CSS variables
  useEffect(() => {
    const theme = THEMES[settings.theme];
    const root = document.documentElement;
    
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-foreground', theme.colors.foreground);
  }, [settings.theme]);

  // Load data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("habits");
    const storedStats = localStorage.getItem("userStats");
    const storedSettings = localStorage.getItem("appSettings");

    if (stored) {
      try {
        const parsedHabits = JSON.parse(stored);
        const updatedHabits = parsedHabits.map((habit: Habit) => {
          const completedToday = habit.lastCompleted === today;
          return {
            ...habit,
            completedToday,
            history: habit.history || [],
            icon: habit.icon || "🎯",
            difficulty: habit.difficulty || "medium",
            schedule: habit.schedule || { type: "daily" },
            timeOfDay: habit.timeOfDay || "anytime",
            isPaused: habit.isPaused || false,
            order: habit.order ?? 999,
          };
        });
        setHabits(updatedHabits.sort((a: Habit, b: Habit) => (a.order || 999) - (b.order || 999)));
      } catch (e) {
        console.error("Failed to load habits:", e);
      }
    }

    if (storedStats) {
      try {
        const stats = JSON.parse(storedStats);
        setUserStats({
          ...stats,
          perfectDayStreak: stats.perfectDayStreak || 0,
          streakFreezesUsed: stats.streakFreezesUsed || 0,
          lastFreezeMonth: stats.lastFreezeMonth || "",
        });
      } catch (e) {
        console.error("Failed to load stats:", e);
      }
    }

    if (storedSettings) {
      try {
        setSettings(JSON.parse(storedSettings));
      } catch (e) {
        console.error("Failed to load settings:", e);
      }
    }

    // Set daily quote
    const quoteIndex = new Date().getDate() % MOTIVATIONAL_QUOTES.length;
    setDailyQuote(MOTIVATIONAL_QUOTES[quoteIndex]);
  }, [today]);

  // Save to localStorage
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem("habits", JSON.stringify(habits));
    } else {
      localStorage.removeItem("habits");
    }
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("userStats", JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
  }, [settings]);

  // Check if habit should be active today
  const isHabitActiveToday = (habit: Habit): boolean => {
    if (habit.isPaused) return false;
    if (!habit.schedule || habit.schedule.type === "daily") return true;
    if (habit.schedule.type === "specific" && habit.schedule.days) {
      const dayOfWeek = new Date().getDay();
      return habit.schedule.days.includes(dayOfWeek);
    }
    return true;
  };

  const addHabit = (
    name: string,
    icon: string,
    difficulty: "easy" | "medium" | "hard",
    schedule: { type: "daily" | "specific" | "custom"; days?: number[] },
    timeOfDay: TimeOfDay,
    customColor: string
  ) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      color: Math.floor(Math.random() * 5).toString(),
      customColor,
      icon,
      difficulty,
      streak: 0,
      completedToday: false,
      lastCompleted: null,
      history: [],
      schedule,
      timeOfDay,
      isPaused: false,
      order: habits.length,
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const playCompletionSound = () => {
    if (!settings.soundEnabled) return;
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  const calculateCurrentStreak = (allHabits: Habit[]): number => {
    if (allHabits.length === 0) return 0;

    let streak = 0;
    let checkDate = new Date();

    while (true) {
      const dateStr = format(checkDate, "yyyy-MM-dd");
      const anyCompleted = allHabits.some((habit) =>
        habit.history?.some((h) => h.date === dateStr && h.completed)
      );

      if (!anyCompleted) {
        if (format(new Date(), "yyyy-MM-dd") === dateStr) {
          break;
        }
        break;
      }

      streak++;
      checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);

      if (streak > 365) break;
    }

    return streak;
  };

  const calculateLongestStreak = (allHabits: Habit[]): number => {
    if (allHabits.length === 0) return 0;

    const allDates = new Set<string>();
    allHabits.forEach((habit) => {
      habit.history?.forEach((entry) => {
        if (entry.completed) {
          allDates.add(entry.date);
        }
      });
    });

    const sortedDates = Array.from(allDates).sort();
    let longest = 0;
    let current = 1;

    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = parseISO(sortedDates[i - 1]);
      const currDate = parseISO(sortedDates[i]);
      const diff = differenceInDays(currDate, prevDate);

      if (diff === 1) {
        current++;
        longest = Math.max(longest, current);
      } else {
        current = 1;
      }
    }

    return Math.max(longest, current);
  };

  const calculatePerfectDayStreak = (allHabits: Habit[]): number => {
    if (allHabits.length === 0) return 0;

    let streak = 0;
    let checkDate = new Date();

    while (true) {
      const dateStr = format(checkDate, "yyyy-MM-dd");
      const activeHabits = allHabits.filter((h) => !h.isPaused);
      const completedCount = activeHabits.reduce((count, habit) => {
        const entry = habit.history?.find((h) => h.date === dateStr && h.completed);
        return entry ? count + 1 : count;
      }, 0);

      if (completedCount < activeHabits.length) {
        if (format(new Date(), "yyyy-MM-dd") === dateStr) {
          break;
        }
        break;
      }

      streak++;
      checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);

      if (streak > 365) break;
    }

    return streak;
  };

  const toggleHabit = (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;

    const wasCompletedToday = habit.lastCompleted === today;

    if (!wasCompletedToday) {
      // Show quick note dialog
      setPendingNote({ habitId: id, habitName: habit.name });
    } else {
      // Direct uncomplete
      completeToggle(id, "");
    }
  };

  const completeToggle = (id: string, note: string) => {
    setHabits((prev) => {
      const updatedHabits = prev.map((habit) => {
        if (habit.id !== id) return habit;

        const wasCompletedToday = habit.lastCompleted === today;
        const newCompletedToday = !wasCompletedToday;

        const history = habit.history || [];
        const existingIndex = history.findIndex((h) => h.date === today);

        let newHistory;
        if (existingIndex >= 0) {
          newHistory = [...history];
          newHistory[existingIndex] = {
            date: today,
            completed: newCompletedToday,
            note: note || newHistory[existingIndex].note,
          };
        } else {
          newHistory = [...history, { date: today, completed: newCompletedToday, note }];
        }

        let newStreak = habit.streak;
        if (newCompletedToday) {
          if (habit.lastCompleted) {
            const lastDate = parseISO(habit.lastCompleted);
            const todayDate = new Date();
            const diffDays = Math.floor(
              (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
            );

            if (diffDays === 1) {
              newStreak = habit.streak + 1;
            } else {
              newStreak = 1;
            }
          } else {
            newStreak = 1;
          }

          if (newStreak === 3 || newStreak === 7 || newStreak % 10 === 0) {
            setShowConfetti(true);
          }

          playCompletionSound();
        } else {
          newStreak = Math.max(0, habit.streak - 1);
        }

        return {
          ...habit,
          completedToday: newCompletedToday,
          lastCompleted: newCompletedToday ? today : null,
          streak: newStreak,
          history: newHistory,
        };
      });

      const totalCompletions = updatedHabits.reduce((sum, h) => {
        return sum + (h.history?.filter((entry) => entry.completed).length || 0);
      }, 0);

      const totalXP = updatedHabits.reduce((sum, h) => {
        const completions = h.history?.filter((entry) => entry.completed).length || 0;
        const xpPerCompletion = h.difficulty === "hard" ? 25 : h.difficulty === "medium" ? 15 : 10;
        return sum + completions * xpPerCompletion;
      }, 0);

      const currentStreak = calculateCurrentStreak(updatedHabits);
      const longestStreak = Math.max(
        calculateLongestStreak(updatedHabits),
        userStats.longestStreak
      );
      const perfectDayStreak = calculatePerfectDayStreak(updatedHabits);

      const newLevel = Math.floor(totalXP / 100) + 1;

      const activeHabits = updatedHabits.filter((h) => !h.isPaused);
      const completedToday = activeHabits.filter((h) => h.completedToday).length;
      if (completedToday === activeHabits.length && activeHabits.length > 0) {
        setShowConfetti(true);
      }

      setUserStats({
        ...userStats,
        totalXP,
        level: newLevel,
        totalCompletions,
        currentStreak,
        longestStreak,
        perfectDayStreak,
      });

      return updatedHabits;
    });

    setPendingNote(null);
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const togglePause = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, isPaused: !habit.isPaused } : habit
      )
    );
  };

  const updateHistory = (habitId: string, date: string, completed: boolean, isRestDay: boolean, note?: string) => {
    setHabits((prev) => {
      const updatedHabits = prev.map((habit) => {
        if (habit.id !== habitId) return habit;

        const history = habit.history || [];
        const existingIndex = history.findIndex((h) => h.date === date);

        let newHistory;
        if (existingIndex >= 0) {
          newHistory = [...history];
          newHistory[existingIndex] = {
            date,
            completed,
            isRestDay,
            note: note !== undefined ? note : newHistory[existingIndex].note,
          };
        } else {
          newHistory = [...history, { date, completed, isRestDay, note }];
        }

        // Recalculate streak based on updated history
        const sortedCompletions = newHistory
          .filter((h) => h.completed)
          .map((h) => h.date)
          .sort()
          .reverse();

        let newStreak = 0;
        const todayStr = format(new Date(), "yyyy-MM-dd");
        
        if (sortedCompletions.length > 0) {
          const latestCompletion = sortedCompletions[0];
          const latestDate = parseISO(latestCompletion);
          const todayDate = new Date();
          const diffDays = differenceInDays(todayDate, latestDate);

          if (diffDays <= 1) {
            newStreak = 1;
            for (let i = 1; i < sortedCompletions.length; i++) {
              const prevDate = parseISO(sortedCompletions[i - 1]);
              const currDate = parseISO(sortedCompletions[i]);
              const diff = differenceInDays(prevDate, currDate);
              
              if (diff === 1) {
                newStreak++;
              } else {
                break;
              }
            }
          }
        }

        const completedToday = newHistory.some((h) => h.date === todayStr && h.completed);
        const lastCompleted = completedToday ? todayStr : (sortedCompletions[0] || null);

        return {
          ...habit,
          history: newHistory,
          streak: newStreak,
          completedToday,
          lastCompleted,
        };
      });

      // Recalculate user stats
      const totalCompletions = updatedHabits.reduce((sum, h) => {
        return sum + (h.history?.filter((entry) => entry.completed).length || 0);
      }, 0);

      const totalXP = updatedHabits.reduce((sum, h) => {
        const completions = h.history?.filter((entry) => entry.completed).length || 0;
        const xpPerCompletion = h.difficulty === "hard" ? 25 : h.difficulty === "medium" ? 15 : 10;
        return sum + completions * xpPerCompletion;
      }, 0);

      const currentStreak = calculateCurrentStreak(updatedHabits);
      const longestStreak = Math.max(
        calculateLongestStreak(updatedHabits),
        userStats.longestStreak
      );
      const perfectDayStreak = calculatePerfectDayStreak(updatedHabits);
      const newLevel = Math.floor(totalXP / 100) + 1;

      setUserStats({
        ...userStats,
        totalXP,
        level: newLevel,
        totalCompletions,
        currentStreak,
        longestStreak,
        perfectDayStreak,
      });

      return updatedHabits;
    });
  };

  // Filter and group habits
  const activeHabits = settings.showArchivedHabits
    ? habits
    : habits.filter((h) => !h.isPaused);

  const habitsByTime = useMemo(() => {
    const groups: Record<TimeOfDay, Habit[]> = {
      morning: [],
      afternoon: [],
      evening: [],
      anytime: [],
    };

    activeHabits.forEach((habit) => {
      const time = habit.timeOfDay || "anytime";
      groups[time].push(habit);
    });

    return groups;
  }, [activeHabits]);

  const completedCount = activeHabits.filter((h) => h.completedToday && isHabitActiveToday(h)).length;
  const totalCount = activeHabits.filter((h) => isHabitActiveToday(h)).length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const getTimeIcon = (time: TimeOfDay) => {
    switch (time) {
      case "morning":
        return Sunrise;
      case "afternoon":
        return Sun;
      case "evening":
        return Sunset;
      default:
        return Clock;
    }
  };

  const getTimeLabel = (time: TimeOfDay) => {
    return time.charAt(0).toUpperCase() + time.slice(1);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <ConfettiEffect trigger={showConfetti} onComplete={() => setShowConfetti(false)} />

      <AnimatePresence>
        {pendingNote && (
          <QuickNote
            habitName={pendingNote.habitName}
            onSave={(note) => completeToggle(pendingNote.habitId, note)}
            onSkip={() => completeToggle(pendingNote.habitId, "")}
          />
        )}
      </AnimatePresence>

      {activeTab === "home" ? (
        <>
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
            <div className="max-w-2xl mx-auto px-4 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-foreground mb-1">Daily Habits</h1>
                  <p className="text-muted-foreground text-sm">
                    {format(new Date(), "EEEE, MMMM d")}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {totalCount > 0 && (
                    <div className="text-right">
                      <div className="text-2xl text-foreground">
                        {completedCount}/{totalCount}
                      </div>
                      <div className="text-xs text-muted-foreground">completed</div>
                    </div>
                  )}
                  <div className="text-right bg-primary/10 px-3 py-2 rounded-lg">
                    <div className="text-lg text-primary">Lv.{userStats.level}</div>
                    <div className="text-xs text-muted-foreground">{userStats.totalXP} XP</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
            {/* Daily Quote */}
            {settings.motivationalQuotes && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 border-none text-center">
                  <p className="text-sm text-foreground">{dailyQuote}</p>
                </Card>
              </motion.div>
            )}

            {/* Motivational Banner */}
            <MotivationalBanner
              completedToday={completedCount}
              totalHabits={totalCount}
              currentStreak={userStats.currentStreak}
              perfectDayStreak={userStats.perfectDayStreak}
            />

            {/* Weekly Review */}
            <WeeklyReview habits={habits} />

            {/* Perfect Day Achievement */}
            {totalCount > 0 && allCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <Card className="p-6 bg-gradient-to-br from-chart-3/20 to-chart-2/20 border-none text-center">
                  <Trophy className="w-12 h-12 text-chart-3 mx-auto mb-2" />
                  <h3 className="text-foreground mb-1">Perfect Day! 🎉</h3>
                  <p className="text-sm text-muted-foreground">
                    You completed all your habits! +50 bonus XP
                  </p>
                </Card>
              </motion.div>
            )}

            {/* Habits by Time of Day */}
            {habits.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🌱</div>
                <h2 className="text-foreground mb-2">No habits yet</h2>
                <p className="text-muted-foreground mb-6">
                  Start building your daily routine by adding your first habit
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {(["morning", "afternoon", "evening", "anytime"] as TimeOfDay[]).map((time) => {
                  const timeHabits = habitsByTime[time].filter((h) => isHabitActiveToday(h));
                  if (timeHabits.length === 0) return null;

                  const TimeIcon = getTimeIcon(time);
                  return (
                    <div key={time} className="space-y-3">
                      <div className="flex items-center gap-2 px-1">
                        <TimeIcon className="w-5 h-5 text-muted-foreground" />
                        <h3 className="text-foreground">{getTimeLabel(time)}</h3>
                        <div className="flex-1 h-px bg-border ml-2" />
                      </div>
                      <div className="space-y-3">
                        {timeHabits.map((habit) => (
                          <HabitCard
                            key={habit.id}
                            habit={habit}
                            onToggle={toggleHabit}
                            onDelete={deleteHabit}
                            onUpdateHistory={updateHistory}
                            onTogglePause={togglePause}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Floating Add Button */}
          <div className="fixed bottom-16 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pointer-events-none">
            <div className="max-w-2xl mx-auto pointer-events-auto">
              <AddHabitDialog onAdd={addHabit} />
            </div>
          </div>
        </>
      ) : activeTab === "stats" ? (
        <Statistics habits={habits} userStats={userStats} />
      ) : (
        <Settings settings={settings} onSettingsChange={setSettings} />
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;