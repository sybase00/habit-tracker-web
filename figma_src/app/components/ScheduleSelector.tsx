import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar, Check } from "lucide-react";

interface ScheduleSelectorProps {
  value: {
    type: "daily" | "specific" | "custom";
    days?: number[];
  };
  onChange: (schedule: { type: "daily" | "specific" | "custom"; days?: number[] }) => void;
}

const DAYS = [
  { label: "S", value: 0, name: "Sunday" },
  { label: "M", value: 1, name: "Monday" },
  { label: "T", value: 2, name: "Tuesday" },
  { label: "W", value: 3, name: "Wednesday" },
  { label: "T", value: 4, name: "Thursday" },
  { label: "F", value: 5, name: "Friday" },
  { label: "S", value: 6, name: "Saturday" },
];

export function ScheduleSelector({ value, onChange }: ScheduleSelectorProps) {
  const [showDayPicker, setShowDayPicker] = useState(value.type === "specific");

  const handleTypeChange = (type: "daily" | "specific") => {
    if (type === "daily") {
      onChange({ type: "daily" });
      setShowDayPicker(false);
    } else {
      onChange({ type: "specific", days: [1, 2, 3, 4, 5] }); // Default to weekdays
      setShowDayPicker(true);
    }
  };

  const toggleDay = (day: number) => {
    const currentDays = value.days || [];
    const newDays = currentDays.includes(day)
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day].sort((a, b) => a - b);
    
    onChange({ type: "specific", days: newDays });
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant={value.type === "daily" ? "default" : "outline"}
          onClick={() => handleTypeChange("daily")}
          className="flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Every Day
        </Button>
        <Button
          type="button"
          variant={value.type === "specific" ? "default" : "outline"}
          onClick={() => handleTypeChange("specific")}
          className="flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Specific Days
        </Button>
      </div>

      {showDayPicker && value.type === "specific" && (
        <div className="grid grid-cols-7 gap-1">
          {DAYS.map((day) => {
            const isSelected = value.days?.includes(day.value);
            return (
              <Button
                key={day.value}
                type="button"
                variant={isSelected ? "default" : "outline"}
                onClick={() => toggleDay(day.value)}
                className="h-10 w-full p-0 relative"
                title={day.name}
              >
                {day.label}
                {isSelected && (
                  <Check className="w-3 h-3 absolute top-0 right-0 m-0.5" />
                )}
              </Button>
            );
          })}
        </div>
      )}

      {value.type === "specific" && value.days && value.days.length > 0 && (
        <p className="text-xs text-muted-foreground text-center">
          {value.days.map((d) => DAYS[d].name).join(", ")}
        </p>
      )}
    </div>
  );
}
