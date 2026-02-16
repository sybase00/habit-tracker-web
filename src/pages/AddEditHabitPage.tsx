import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useHabitById, createHabit, updateHabit } from '../hooks/useHabits';
import { DAILY_FREQUENCY } from '../models/types';
import EmojiPicker from '../components/EmojiPicker';
import FrequencySelector from '../components/FrequencySelector';

export default function AddEditHabitPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = id != null;
  const habitId = isEdit ? Number(id) : undefined;

  const existingHabit = useHabitById(habitId);

  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('✅');
  const [frequency, setFrequency] = useState<number[]>(DAILY_FREQUENCY);
  const [initialized, setInitialized] = useState(!isEdit);

  useEffect(() => {
    if (isEdit && existingHabit && !initialized) {
      setName(existingHabit.name);
      setEmoji(existingHabit.emoji);
      setFrequency(existingHabit.frequency);
      setInitialized(true);
    }
  }, [isEdit, existingHabit, initialized]);

  const canSave = name.trim().length > 0 && name.trim().length <= 50;

  const handleSave = async () => {
    if (!canSave) return;
    if (isEdit && habitId != null) {
      await updateHabit(habitId, {
        name: name.trim(),
        emoji,
        frequency,
      });
    } else {
      await createHabit(name.trim(), emoji, frequency);
    }
    navigate(-1);
  };

  if (isEdit && !initialized) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center">
        <p className="text-muted-charcoal">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      <header className="flex items-center justify-between px-4 py-3">
        <button onClick={() => navigate(-1)} className="p-2 text-dark-charcoal">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-medium text-dark-charcoal">
          {isEdit ? 'Edit Habit' : 'New Habit'}
        </h1>
        <div className="w-10" />
      </header>

      <div className="px-4 pb-8 space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-dark-charcoal mb-2">
            Habit name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Read for 30 minutes"
            maxLength={50}
            className="w-full px-4 py-3 rounded-xl bg-warm-gray text-dark-charcoal placeholder-medium-gray outline-none focus:ring-2 focus:ring-warm-beige transition-all"
          />
          <p className="text-xs text-medium-gray mt-1 text-right">
            {name.length}/50
          </p>
        </div>

        {/* Emoji */}
        <div>
          <label className="block text-sm font-medium text-dark-charcoal mb-2">
            Icon
          </label>
          <EmojiPicker selected={emoji} onSelect={setEmoji} />
        </div>

        {/* Frequency */}
        <div>
          <label className="block text-sm font-medium text-dark-charcoal mb-2">
            Frequency
          </label>
          <FrequencySelector selected={frequency} onChange={setFrequency} />
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          disabled={!canSave}
          className={`w-full py-3 rounded-xl font-medium transition-all duration-200 ${
            canSave
              ? 'bg-warm-beige text-white hover:opacity-90'
              : 'bg-light-gray text-medium-gray cursor-not-allowed'
          }`}
        >
          {isEdit ? 'Save Changes' : 'Create Habit'}
        </button>
      </div>
    </div>
  );
}
