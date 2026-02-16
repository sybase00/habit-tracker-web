import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings } from 'lucide-react';
import type { UserSettings } from '../models/types';
import { useHabits } from '../hooks/useHabits';
import { useHabitsForDate, toggleCompletion } from '../hooks/useCompletions';
import { useStats } from '../hooks/useStats';
import BottomNav from '../components/BottomNav';
import CheckInTab from './tabs/CheckInTab';
import HabitsTab from './tabs/HabitsTab';
import StatsTab from './tabs/StatsTab';
import LifeTab from './tabs/LifeTab';

interface HomePageProps {
  settings: UserSettings;
  onToggleCompactView: () => void;
}

const TAB_TITLES = ['Home', 'Habits', 'Stats', 'Life'];

export default function HomePage({ settings, onToggleCompactView }: HomePageProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const navigate = useNavigate();

  const habits = useHabits();
  const habitsForDate = useHabitsForDate(habits, selectedDate);
  const { habitStats, weeklySummary } = useStats(habits);

  const completedCount = habitsForDate.filter((h) => h.isCompleted).length;
  const totalCount = habitsForDate.length;

  const handleDateSelect = useCallback((date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date <= today) {
      setSelectedDate(date);
    }
  }, []);

  const handleToggleCompletion = useCallback(
    (habitId: number) => {
      toggleCompletion(habitId, selectedDate);
    },
    [selectedDate]
  );

  return (
    <div className="flex flex-col h-screen bg-off-white">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3">
        <h1 className="text-lg font-medium text-dark-charcoal">
          {TAB_TITLES[activeTab]}
        </h1>
        <button
          onClick={() => navigate('/settings')}
          className="p-2 text-dark-charcoal hover:text-muted-charcoal"
        >
          <Settings size={20} strokeWidth={1.5} />
        </button>
      </header>

      {/* Tab content */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {activeTab === 0 && (
          <CheckInTab
            habits={habitsForDate}
            completedCount={completedCount}
            totalCount={totalCount}
            selectedDate={selectedDate}
            isCompactView={settings.isCompactView}
            habitStats={habitStats}
            onDateSelect={handleDateSelect}
            onToggleCompletion={handleToggleCompletion}
            onToggleCompactView={onToggleCompactView}
            onHabitClick={(id) => navigate(`/habit/${id}`)}
          />
        )}
        {activeTab === 1 && (
          <HabitsTab
            habits={habits}
            onHabitClick={(id) => navigate(`/edit/${id}`)}
            onAddClick={() => navigate('/add')}
          />
        )}
        {activeTab === 2 && (
          <StatsTab
            habits={habits}
            habitStats={habitStats}
            weeklySummary={weeklySummary}
            onHabitClick={(id) => navigate(`/habit/${id}`)}
          />
        )}
        {activeTab === 3 && (
          <LifeTab
            userName={settings.userName}
            birthday={settings.userBirthday}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
