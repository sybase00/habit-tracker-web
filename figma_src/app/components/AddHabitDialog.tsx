import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { IconPicker } from "./IconPicker";
import { DifficultySelector } from "./DifficultySelector";
import { HabitTemplates } from "./HabitTemplates";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScheduleSelector } from "./ScheduleSelector";
import { TimeOfDaySelector } from "./TimeOfDaySelector";
import { ColorPicker } from "./ColorPicker";
import { Separator } from "./ui/separator";
import { TimeOfDay } from "../types";

interface AddHabitDialogProps {
  onAdd: (
    name: string,
    icon: string,
    difficulty: "easy" | "medium" | "hard",
    schedule: { type: "daily" | "specific" | "custom"; days?: number[] },
    timeOfDay: TimeOfDay,
    customColor: string
  ) => void;
}

export function AddHabitDialog({ onAdd }: AddHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [habitName, setHabitName] = useState("");
  const [habitIcon, setHabitIcon] = useState("🎯");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [schedule, setSchedule] = useState<{ type: "daily" | "specific" | "custom"; days?: number[] }>({
    type: "daily",
  });
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("anytime");
  const [customColor, setCustomColor] = useState("#b8a8d9");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (habitName.trim()) {
      onAdd(habitName.trim(), habitIcon, difficulty, schedule, timeOfDay, customColor);
      resetForm();
      setOpen(false);
    }
  };

  const resetForm = () => {
    setHabitName("");
    setHabitIcon("🎯");
    setDifficulty("medium");
    setSchedule({ type: "daily" });
    setTimeOfDay("anytime");
    setCustomColor("#b8a8d9");
  };

  const handleTemplateSelect = (template: {
    name: string;
    icon: string;
    difficulty: "easy" | "medium" | "hard";
  }) => {
    onAdd(template.name, template.icon, template.difficulty, { type: "daily" }, "anytime", customColor);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm" size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Add New Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Habit</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="custom" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="custom">Custom</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="custom" className="space-y-4 mt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="habit-name">Habit Name</Label>
                <Input
                  id="habit-name"
                  placeholder="e.g., Morning meditation"
                  value={habitName}
                  onChange={(e) => setHabitName(e.target.value)}
                  className="bg-input-background border-border"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Icon</Label>
                  <IconPicker value={habitIcon} onChange={setHabitIcon} />
                </div>

                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {["#b8a8d9", "#a8c9a8", "#f3c5a8", "#87c9d9", "#e8c1c1", "#a8d9c9"].map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setCustomColor(color)}
                        className={`w-full aspect-square rounded-lg transition-all ${
                          customColor === color ? "ring-2 ring-primary ring-offset-2 scale-110" : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Difficulty</Label>
                <DifficultySelector value={difficulty} onChange={setDifficulty} />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Schedule</Label>
                <ScheduleSelector value={schedule} onChange={setSchedule} />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Time of Day</Label>
                <TimeOfDaySelector value={timeOfDay} onChange={setTimeOfDay} />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!habitName.trim()}
                >
                  Create
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="templates" className="mt-4">
            <HabitTemplates onSelect={handleTemplateSelect} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
