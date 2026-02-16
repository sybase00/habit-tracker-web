import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSettings } from './hooks/useSettings';
import OnboardingPage from './pages/OnboardingPage';
import HomePage from './pages/HomePage';
import HabitDetailPage from './pages/HabitDetailPage';
import AddEditHabitPage from './pages/AddEditHabitPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const { settings, updateSettings } = useSettings();

  if (!settings.onboardingComplete) {
    return (
      <BrowserRouter>
        <OnboardingPage
          onComplete={(name, birthday) =>
            updateSettings({
              userName: name,
              userBirthday: birthday,
              onboardingComplete: true,
            })
          }
        />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto min-h-screen bg-off-white">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                settings={settings}
                onToggleCompactView={() =>
                  updateSettings({ isCompactView: !settings.isCompactView })
                }
              />
            }
          />
          <Route path="/habit/:id" element={<HabitDetailPage />} />
          <Route path="/add" element={<AddEditHabitPage />} />
          <Route path="/edit/:id" element={<AddEditHabitPage />} />
          <Route
            path="/settings"
            element={
              <SettingsPage settings={settings} onUpdate={updateSettings} />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
