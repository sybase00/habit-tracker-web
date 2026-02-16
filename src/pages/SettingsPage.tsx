import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { UserSettings } from '../models/types';

interface SettingsPageProps {
  settings: UserSettings;
  onUpdate: (partial: Partial<UserSettings>) => void;
}

export default function SettingsPage({ settings, onUpdate }: SettingsPageProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-off-white">
      <header className="flex items-center gap-3 px-4 py-3">
        <button onClick={() => navigate(-1)} className="p-2 text-dark-charcoal">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-medium text-dark-charcoal">Settings</h1>
      </header>

      <div className="px-4 pb-8 space-y-6">
        {/* Profile */}
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-dark-charcoal">Profile</h3>
          <div className="bg-warm-gray rounded-xl p-4 space-y-3">
            <div>
              <label className="block text-xs text-medium-gray mb-1">Name</label>
              <input
                type="text"
                value={settings.userName}
                onChange={(e) => onUpdate({ userName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-off-white text-dark-charcoal text-sm outline-none focus:ring-2 focus:ring-warm-beige"
              />
            </div>
            <div>
              <label className="block text-xs text-medium-gray mb-1">
                Birthday
              </label>
              <input
                type="date"
                value={settings.userBirthday}
                onChange={(e) => onUpdate({ userBirthday: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-off-white text-dark-charcoal text-sm outline-none focus:ring-2 focus:ring-warm-beige"
              />
            </div>
          </div>
        </section>

        {/* Reminders */}
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-dark-charcoal">Reminders</h3>
          <div className="bg-warm-gray rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-dark-charcoal">Daily reminder</span>
              <button
                onClick={() => onUpdate({ reminderEnabled: !settings.reminderEnabled })}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${
                  settings.reminderEnabled ? 'bg-soft-sage' : 'bg-light-gray'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                    settings.reminderEnabled ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            {settings.reminderEnabled && (
              <div>
                <label className="block text-xs text-medium-gray mb-1">
                  Reminder time
                </label>
                <input
                  type="time"
                  value={settings.reminderTime}
                  onChange={(e) => onUpdate({ reminderTime: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-off-white text-dark-charcoal text-sm outline-none focus:ring-2 focus:ring-warm-beige"
                />
              </div>
            )}
          </div>
        </section>

        {/* About */}
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-dark-charcoal">About</h3>
          <div className="bg-warm-gray rounded-xl p-4">
            <p className="text-sm text-muted-charcoal">
              Habit Tracker — A minimal app for daily habit tracking with a calm,
              neutral pastel aesthetic.
            </p>
            <p className="text-xs text-medium-gray mt-2">Version 1.0.0</p>
          </div>
        </section>
      </div>
    </div>
  );
}
