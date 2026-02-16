import { useState, useCallback } from 'react';
import type { UserSettings } from '../models/types';

const STORAGE_KEY = 'habit-tracker-settings';

const defaultSettings: UserSettings = {
  userName: '',
  userBirthday: '',
  isCompactView: false,
  reminderEnabled: false,
  reminderTime: '21:00',
  onboardingComplete: false,
};

function loadSettings(): UserSettings {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return defaultSettings;
  try {
    return { ...defaultSettings, ...JSON.parse(stored) };
  } catch {
    return defaultSettings;
  }
}

function saveSettings(settings: UserSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>(loadSettings);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      return next;
    });
  }, []);

  return { settings, updateSettings };
}
