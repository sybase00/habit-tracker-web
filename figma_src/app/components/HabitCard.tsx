import { CheckCircle2, Circle, Trash2, MoreVertical, BarChart3, History, Pause, Play, Archive } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { useState } from "react";
import { PointsPopup } from "./PointsPopup";
import { HabitHistory } from "./HabitHistory";
import { HabitStats } from "./HabitStats";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

interface Habit {
  id: string;
  name: string;
  color: string;
  customColor?: string;
  icon?: string;
  difficulty?: "easy" | "medium" | "hard";
  streak: number;
  completedToday: boolean;
  lastCompleted: string | null;
  schedule?: {
    type: "daily" | "specific" | "custom";
    days?: number[];
  };
  isPaused?: boolean;
}

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateHistory?: (habitId: string, date: string, completed: boolean, isRestDay: boolean, note?: string) => void;
  onTogglePause?: (id: string) => void;
}

const PASTEL_COLORS = [
  { bg: "#e8dfe8", text: "#9b8fb8" }, // Lavender
  { bg: "#d9e8d8", text: "#6b9b6b" }, // Sage
  { bg: "#f3dfd0", text: "#d9a888" }, // Peach
  { bg: "#d8e8e8", text: "#88a8c8" }, // Sky
  { bg: "#f0e8d8", text: "#c8a888" }, // Cream
];

export function HabitCard({ habit, onToggle, onDelete, onUpdateHistory, onTogglePause }: HabitCardProps) {
  const colorIndex = parseInt(habit.color) % PASTEL_COLORS.length;
  const defaultColors = PASTEL_COLORS[colorIndex];
  
  // Use custom color if available
  const bgColor = habit.customColor ? `${habit.customColor}30` : defaultColors.bg;
  const textColor = habit.customColor || defaultColors.text;

  const [showPoints, setShowPoints] = useState(false);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });
  const [showHistory, setShowHistory] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const getXP = () => {
    const baseXP = habit.difficulty === "hard" ? 25 : habit.difficulty === "medium" ? 15 : 10;
    return baseXP + (habit.streak * 2);
  };

  const handleToggle = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setClickPosition({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    
    if (!habit.completedToday) {
      setShowPoints(true);
      setTimeout(() => setShowPoints(false), 1000);
    }
    
    onToggle(habit.id);
  };

  return (
    <>
      <PointsPopup 
        show={showPoints} 
        points={getXP()} 
        x={clickPosition.x} 
        y={clickPosition.y} 
      />
      
      <HabitHistory
        habit={habit}
        open={showHistory}
        onClose={() => setShowHistory(false)}
        onUpdateHistory={onUpdateHistory || (() => {})}
      />

      <HabitStats
        habit={habit}
        open={showStats}
        onClose={() => setShowStats(false)}
      />

      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.3 }}
      >
        <Card 
          className={`p-4 transition-all duration-200 hover:shadow-md border-none ${habit.isPaused ? 'opacity-60' : ''}`}
          style={{ backgroundColor: bgColor }}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handleToggle}
              className="flex-1 flex items-center gap-3 text-left group"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.1 }}
              >
                {habit.completedToday ? (
                  <motion.div
                    initial={{ scale: 0.8, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle2 
                      className="w-7 h-7 flex-shrink-0" 
                      style={{ color: textColor }}
                    />
                  </motion.div>
                ) : (
                  <Circle 
                    className="w-7 h-7 flex-shrink-0 transition-transform group-hover:scale-110" 
                    style={{ color: textColor, opacity: 0.5 }}
                  />
                )}
              </motion.div>
              
              {habit.icon && (
                <div className="text-2xl flex-shrink-0">{habit.icon}</div>
              )}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 
                    className={`truncate ${habit.completedToday ? 'opacity-70' : ''}`}
                    style={{ color: textColor }}
                  >
                    {habit.name}
                  </h3>
                  {habit.isPaused && (
                    <span className="text-xs px-1.5 py-0.5 bg-muted rounded" style={{ color: textColor }}>
                      Paused
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  {habit.streak > 0 && (
                    <p 
                      className="text-sm"
                      style={{ color: textColor, opacity: 0.7 }}
                    >
                      {habit.streak} day{habit.streak !== 1 ? 's' : ''} 🔥
                    </p>
                  )}
                  {habit.difficulty && (
                    <span 
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ 
                        backgroundColor: textColor, 
                        color: bgColor,
                        opacity: 0.8
                      }}
                    >
                      +{habit.difficulty === "hard" ? 25 : habit.difficulty === "medium" ? 15 : 10} XP
                    </span>
                  )}
                </div>
              </div>
            </button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0 h-8 w-8"
                  style={{ color: textColor }}
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowStats(true)}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Statistics
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowHistory(true)}>
                  <History className="w-4 h-4 mr-2" />
                  Edit History
                </DropdownMenuItem>
                {onTogglePause && (
                  <DropdownMenuItem onClick={() => onTogglePause(habit.id)}>
                    {habit.isPaused ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Resume Habit
                      </>
                    ) : (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause Habit
                      </>
                    )}
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onDelete(habit.id)} className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Habit
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Card>
      </motion.div>
    </>
  );
}