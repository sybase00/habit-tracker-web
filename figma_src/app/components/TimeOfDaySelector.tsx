import { Button } from "./ui/button";
import { Sunrise, Sun, Sunset, Clock } from "lucide-react";

interface TimeOfDaySelectorProps {
  value: "morning" | "afternoon" | "evening" | "anytime";
  onChange: (timeOfDay: "morning" | "afternoon" | "evening" | "anytime") => void;
}

const TIME_OPTIONS = [
  { value: "morning" as const, label: "Morning", icon: Sunrise, color: "text-chart-3" },
  { value: "afternoon" as const, label: "Afternoon", icon: Sun, color: "text-chart-1" },
  { value: "evening" as const, label: "Evening", icon: Sunset, color: "text-chart-4" },
  { value: "anytime" as const, label: "Anytime", icon: Clock, color: "text-muted-foreground" },
];

export function TimeOfDaySelector({ value, onChange }: TimeOfDaySelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {TIME_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isSelected = value === option.value;
        return (
          <Button
            key={option.value}
            type="button"
            variant={isSelected ? "default" : "outline"}
            onClick={() => onChange(option.value)}
            className="flex items-center gap-2 h-auto py-3"
          >
            <Icon className={`w-4 h-4 ${isSelected ? "" : option.color}`} />
            <span className="text-sm">{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
