import { Button } from "./ui/button";
import { Check } from "lucide-react";

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

const HABIT_COLORS = [
  { name: "Lavender", value: "#b8a8d9" },
  { name: "Sage", value: "#a8c9a8" },
  { name: "Peach", value: "#f3c5a8" },
  { name: "Sky", value: "#87c9d9" },
  { name: "Rose", value: "#e8c1c1" },
  { name: "Mint", value: "#a8d9c9" },
  { name: "Coral", value: "#f3a8c5" },
  { name: "Lemon", value: "#f3e8a8" },
  { name: "Periwinkle", value: "#a8c5f3" },
  { name: "Mauve", value: "#d9a8c9" },
];

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {HABIT_COLORS.map((color) => {
        const isSelected = value === color.value;
        return (
          <button
            key={color.value}
            type="button"
            onClick={() => onChange(color.value)}
            className={`
              w-full aspect-square rounded-lg transition-all
              ${isSelected ? "ring-2 ring-primary ring-offset-2 scale-110" : "hover:scale-105"}
            `}
            style={{ backgroundColor: color.value }}
            title={color.name}
          >
            {isSelected && (
              <div className="w-full h-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white drop-shadow-md" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
