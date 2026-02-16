const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface FrequencySelectorProps {
  selected: number[];
  onChange: (frequency: number[]) => void;
}

export default function FrequencySelector({
  selected,
  onChange,
}: FrequencySelectorProps) {
  const toggle = (day: number) => {
    if (selected.includes(day)) {
      if (selected.length > 1) {
        onChange(selected.filter((d) => d !== day));
      }
    } else {
      onChange([...selected, day].sort());
    }
  };

  const selectAll = () => onChange([0, 1, 2, 3, 4, 5, 6]);
  const selectWeekdays = () => onChange([1, 2, 3, 4, 5]);
  const selectWeekends = () => onChange([0, 6]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {DAYS.map((label, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors duration-200 ${
              selected.includes(i)
                ? 'bg-soft-sage text-white'
                : 'bg-warm-gray text-muted-charcoal hover:bg-light-gray'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={selectAll}
          className="text-xs text-warm-beige hover:text-dark-charcoal transition-colors"
        >
          Every day
        </button>
        <button
          onClick={selectWeekdays}
          className="text-xs text-warm-beige hover:text-dark-charcoal transition-colors"
        >
          Weekdays
        </button>
        <button
          onClick={selectWeekends}
          className="text-xs text-warm-beige hover:text-dark-charcoal transition-colors"
        >
          Weekends
        </button>
      </div>
    </div>
  );
}
