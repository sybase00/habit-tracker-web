import { useState } from "react";
import { Button } from "./ui/button";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

const ICONS = [
  "🎯", "💪", "📚", "🧘", "💧", "🏃", "✍️", "🎨", "🎵", "🌱",
  "🍎", "🥗", "😴", "☀️", "🌙", "⭐", "🔥", "💎", "🚀", "🎮",
  "💻", "📱", "☕", "🍵", "🧠", "❤️", "🎓", "🏆", "🌈", "🦋",
  "🌸", "🌿", "🎪", "🎭", "🎬", "📷", "🎸", "🎹", "🎤", "🎧",
  "📖", "✏️", "📝", "🗓️", "⏰", "🔔", "💡", "🛏️", "🏠", "🌍",
  "👟", "🧘‍♀️", "🏋️", "🚴", "🏊", "⚽", "🏀", "🎾", "🏓", "🥊",
];

export function IconPicker({ value, onChange }: IconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 text-3xl bg-input-background"
      >
        {value}
      </Button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-0 top-full mt-2 z-50 bg-card border border-border rounded-lg shadow-lg p-3 w-64 max-h-64 overflow-y-auto">
            <div className="grid grid-cols-6 gap-2">
              {ICONS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => {
                    onChange(icon);
                    setIsOpen(false);
                  }}
                  className={`w-10 h-10 text-2xl hover:bg-accent rounded transition-colors ${
                    value === icon ? "bg-accent ring-2 ring-primary" : ""
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
