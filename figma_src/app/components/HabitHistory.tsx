import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { ChevronLeft, ChevronRight, Calendar, StickyNote, X } from "lucide-react";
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
  history?: HabitHistoryEntry[];
}

interface HabitHistoryProps {
  habit: Habit;
  open: boolean;
  onClose: () => void;
  onUpdateHistory: (habitId: string, date: string, completed: boolean, isRestDay: boolean, note?: string) => void;
}

export function HabitHistory({ habit, open, onClose, onUpdateHistory }: HabitHistoryProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editNote, setEditNote] = useState("");

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEntryForDate = (date: Date): HabitHistoryEntry | undefined => {
    const dateStr = format(date, "yyyy-MM-dd");
    return habit.history?.find((h) => h.date === dateStr);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const entry = getEntryForDate(date);
    setEditNote(entry?.note || "");
  };

  const handleToggleComplete = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const entry = getEntryForDate(date);
    onUpdateHistory(habit.id, dateStr, !entry?.completed, false);
  };

  const handleToggleRestDay = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const entry = getEntryForDate(date);
    onUpdateHistory(habit.id, dateStr, false, !entry?.isRestDay);
  };

  const handleSaveNote = () => {
    if (selectedDate) {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      const entry = getEntryForDate(selectedDate);
      onUpdateHistory(habit.id, dateStr, entry?.completed || false, entry?.isRestDay || false, editNote);
      setSelectedDate(null);
      setEditNote("");
    }
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Get weekday headers
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  // Pad days to start on correct weekday
  const firstDayOfWeek = monthStart.getDay();
  const paddedDays = [...Array(firstDayOfWeek).fill(null), ...daysInMonth];

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-2xl">{habit.icon || "🎯"}</span>
              {habit.name} - History
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="icon" onClick={previousMonth}>
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <h3 className="text-foreground">{format(currentMonth, "MMMM yyyy")}</h3>
              <Button variant="ghost" size="icon" onClick={nextMonth}>
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Calendar Grid */}
            <Card className="p-4">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                  <div key={day} className="text-center text-xs text-muted-foreground font-medium py-1">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {paddedDays.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const entry = getEntryForDate(day);
                  const isToday = isSameDay(day, new Date());
                  const isFuture = day > new Date();

                  return (
                    <motion.button
                      key={format(day, "yyyy-MM-dd")}
                      onClick={() => !isFuture && handleDateClick(day)}
                      whileHover={!isFuture ? { scale: 1.1 } : {}}
                      whileTap={!isFuture ? { scale: 0.95 } : {}}
                      disabled={isFuture}
                      className={`
                        aspect-square rounded-lg text-sm relative
                        ${isFuture ? "opacity-30 cursor-not-allowed" : "cursor-pointer"}
                        ${isToday ? "ring-2 ring-primary" : ""}
                        ${entry?.completed ? "bg-chart-2 text-white font-medium" : ""}
                        ${entry?.isRestDay ? "bg-chart-1/30 text-foreground" : ""}
                        ${!entry?.completed && !entry?.isRestDay ? "bg-muted/30 hover:bg-muted/50" : ""}
                      `}
                    >
                      {format(day, "d")}
                      {entry?.note && (
                        <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-primary rounded-full m-0.5" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </Card>

            {/* Legend */}
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-chart-2 rounded" />
                <span className="text-muted-foreground">Completed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-chart-1/30 rounded" />
                <span className="text-muted-foreground">Rest Day</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 bg-muted/30 rounded" />
                <span className="text-muted-foreground">Not Done</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Date Dialog */}
      {selectedDate && (
        <Dialog open={!!selectedDate} onOpenChange={() => setSelectedDate(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{format(selectedDate, "EEEE, MMMM d, yyyy")}</DialogTitle>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              {/* Status Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={getEntryForDate(selectedDate)?.completed ? "default" : "outline"}
                  onClick={() => handleToggleComplete(selectedDate)}
                  className="h-auto py-3 flex flex-col gap-1"
                >
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs">Completed</span>
                </Button>
                <Button
                  variant={getEntryForDate(selectedDate)?.isRestDay ? "default" : "outline"}
                  onClick={() => handleToggleRestDay(selectedDate)}
                  className="h-auto py-3 flex flex-col gap-1"
                >
                  <span className="text-lg">😌</span>
                  <span className="text-xs">Rest Day</span>
                </Button>
                <Button
                  variant={!getEntryForDate(selectedDate)?.completed && !getEntryForDate(selectedDate)?.isRestDay ? "default" : "outline"}
                  onClick={() => onUpdateHistory(habit.id, format(selectedDate, "yyyy-MM-dd"), false, false)}
                  className="h-auto py-3 flex flex-col gap-1"
                >
                  <X className="w-5 h-5" />
                  <span className="text-xs">Not Done</span>
                </Button>
              </div>

              {/* Note */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <StickyNote className="w-4 h-4 text-muted-foreground" />
                  <label className="text-sm text-foreground">Note (optional)</label>
                </div>
                <Textarea
                  placeholder="How did it go?"
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  className="min-h-20"
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setSelectedDate(null)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSaveNote} className="flex-1">
                  Save
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}