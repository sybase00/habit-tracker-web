import { Button } from "./ui/button";

interface DifficultySelectorProps {
  value: "easy" | "medium" | "hard";
  onChange: (difficulty: "easy" | "medium" | "hard") => void;
}

export function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  const difficulties: Array<{ value: "easy" | "medium" | "hard"; label: string; xp: number; color: string }> = [
    { value: "easy", label: "Easy", xp: 10, color: "bg-chart-2 hover:bg-chart-2/80" },
    { value: "medium", label: "Medium", xp: 15, color: "bg-chart-3 hover:bg-chart-3/80" },
    { value: "hard", label: "Hard", xp: 25, color: "bg-chart-1 hover:bg-chart-1/80" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {difficulties.map((diff) => (
        <Button
          key={diff.value}
          type="button"
          variant={value === diff.value ? "default" : "outline"}
          onClick={() => onChange(diff.value)}
          className={`flex flex-col h-auto py-2 ${
            value === diff.value ? diff.color + " text-white" : ""
          }`}
        >
          <span className="text-sm">{diff.label}</span>
          <span className="text-xs opacity-80">+{diff.xp} XP</span>
        </Button>
      ))}
    </div>
  );
}
