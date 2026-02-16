import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface Template {
  name: string;
  icon: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
}

interface HabitTemplatesProps {
  onSelect: (template: Template) => void;
}

const TEMPLATES: Template[] = [
  { name: "Morning meditation", icon: "🧘", difficulty: "medium", category: "Mindfulness" },
  { name: "Drink water", icon: "💧", difficulty: "easy", category: "Health" },
  { name: "Exercise 30 min", icon: "💪", difficulty: "hard", category: "Fitness" },
  { name: "Read 20 pages", icon: "📚", difficulty: "medium", category: "Learning" },
  { name: "No social media", icon: "📵", difficulty: "hard", category: "Digital Wellness" },
  { name: "Journal", icon: "✍️", difficulty: "easy", category: "Reflection" },
  { name: "Make bed", icon: "🛏️", difficulty: "easy", category: "Routine" },
  { name: "Practice gratitude", icon: "🙏", difficulty: "easy", category: "Mindfulness" },
  { name: "Learn new skill", icon: "🎯", difficulty: "hard", category: "Growth" },
  { name: "Healthy meal", icon: "🥗", difficulty: "medium", category: "Nutrition" },
  { name: "Walk 10k steps", icon: "👟", difficulty: "medium", category: "Fitness" },
  { name: "Sleep 8 hours", icon: "😴", difficulty: "medium", category: "Rest" },
];

export function HabitTemplates({ onSelect }: HabitTemplatesProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-chart-2";
      case "medium":
        return "text-chart-3";
      case "hard":
        return "text-chart-1";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-4">
        <Sparkles className="w-4 h-4 text-primary" />
        <h3 className="text-foreground">Popular Habits</h3>
      </div>
      <div className="px-4 grid grid-cols-2 gap-2">
        {TEMPLATES.map((template, index) => (
          <motion.div
            key={template.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.03 }}
          >
            <Button
              variant="outline"
              onClick={() => onSelect(template)}
              className="w-full h-auto flex flex-col items-start gap-1 p-3 bg-card hover:bg-accent/50"
            >
              <div className="flex items-center gap-2 w-full">
                <span className="text-2xl">{template.icon}</span>
                <span className={`text-xs ${getDifficultyColor(template.difficulty)}`}>
                  {template.difficulty}
                </span>
              </div>
              <span className="text-sm text-left line-clamp-2">{template.name}</span>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
