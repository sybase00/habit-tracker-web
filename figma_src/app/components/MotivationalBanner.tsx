import { useMemo } from "react";
import { Card } from "./ui/card";
import { Sparkles, TrendingUp, Trophy, Target } from "lucide-react";
import { motion } from "motion/react";

interface MotivationalBannerProps {
  completedToday: number;
  totalHabits: number;
  currentStreak: number;
  perfectDayStreak: number;
}

export function MotivationalBanner({
  completedToday,
  totalHabits,
  currentStreak,
  perfectDayStreak,
}: MotivationalBannerProps) {
  const message = useMemo(() => {
    const completionRate = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;

    if (totalHabits === 0) {
      return {
        text: "Add your first habit to begin your journey! 🌱",
        icon: Target,
        color: "text-chart-1",
        bg: "bg-chart-1/10",
      };
    }

    if (completionRate === 100 && perfectDayStreak >= 3) {
      return {
        text: `${perfectDayStreak} perfect days in a row! You're unstoppable! 🔥`,
        icon: Trophy,
        color: "text-chart-3",
        bg: "bg-chart-3/10",
      };
    }

    if (completionRate === 100) {
      return {
        text: "Perfect day! All habits completed! 🎉",
        icon: Trophy,
        color: "text-chart-2",
        bg: "bg-chart-2/10",
      };
    }

    if (completionRate >= 75) {
      return {
        text: "You're doing great! Keep the momentum going! 💪",
        icon: TrendingUp,
        color: "text-chart-2",
        bg: "bg-chart-2/10",
      };
    }

    if (completionRate >= 50) {
      return {
        text: "Good progress! You're over halfway there! ✨",
        icon: Sparkles,
        color: "text-chart-1",
        bg: "bg-chart-1/10",
      };
    }

    if (completedToday > 0) {
      return {
        text: "Nice start! Every habit counts! 🌟",
        icon: Sparkles,
        color: "text-chart-4",
        bg: "bg-chart-4/10",
      };
    }

    if (currentStreak > 0) {
      return {
        text: `You're on a ${currentStreak}-day streak! Don't break it now! 🔥`,
        icon: Target,
        color: "text-chart-3",
        bg: "bg-chart-3/10",
      };
    }

    return {
      text: "A journey of a thousand miles begins with a single step! 🚀",
      icon: Target,
      color: "text-chart-1",
      bg: "bg-chart-1/10",
    };
  }, [completedToday, totalHabits, currentStreak, perfectDayStreak]);

  const Icon = message.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      key={message.text}
    >
      <Card className={`p-4 ${message.bg} border-none`}>
        <div className="flex items-center gap-3">
          <div className={`${message.color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <p className={`text-sm ${message.color} flex-1`}>{message.text}</p>
        </div>
      </Card>
    </motion.div>
  );
}
