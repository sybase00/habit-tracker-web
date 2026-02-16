import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Settings as SettingsIcon, Volume2, Bell, Archive, Sparkles } from "lucide-react";
import { ThemeSelector } from "./ThemeSelector";
import { AppSettings, ThemeName } from "../types";
import { Separator } from "./ui/separator";

interface SettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

export function Settings({ settings, onSettingsChange }: SettingsProps) {
  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <SettingsIcon className="w-6 h-6 text-foreground" />
        <h1 className="text-foreground">Settings</h1>
      </div>

      {/* Theme Selection */}
      <ThemeSelector
        currentTheme={settings.theme}
        onThemeChange={(theme) => updateSetting("theme", theme)}
      />

      <Separator />

      {/* App Preferences */}
      <div className="space-y-4">
        <h3 className="text-foreground">Preferences</h3>
        
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="sound">Completion Sounds</Label>
                <p className="text-sm text-muted-foreground">Play sound when completing habits</p>
              </div>
            </div>
            <Switch
              id="sound"
              checked={settings.soundEnabled}
              onCheckedChange={(checked) => updateSetting("soundEnabled", checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="notifications">Daily Reminders</Label>
                <p className="text-sm text-muted-foreground">Browser notifications for check-ins</p>
              </div>
            </div>
            <Switch
              id="notifications"
              checked={settings.notificationsEnabled}
              onCheckedChange={(checked) => updateSetting("notificationsEnabled", checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="quotes">Motivational Quotes</Label>
                <p className="text-sm text-muted-foreground">Show encouraging messages</p>
              </div>
            </div>
            <Switch
              id="quotes"
              checked={settings.motivationalQuotes}
              onCheckedChange={(checked) => updateSetting("motivationalQuotes", checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Archive className="w-5 h-5 text-muted-foreground" />
              <div>
                <Label htmlFor="archived">Show Archived Habits</Label>
                <p className="text-sm text-muted-foreground">Display paused habits in list</p>
              </div>
            </div>
            <Switch
              id="archived"
              checked={settings.showArchivedHabits}
              onCheckedChange={(checked) => updateSetting("showArchivedHabits", checked)}
            />
          </div>
        </Card>
      </div>

      {/* Data Management */}
      <div className="space-y-4">
        <h3 className="text-foreground">Data</h3>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-4">
            All your data is stored locally in your browser. No account required, no data collected.
          </p>
          <p className="text-xs text-muted-foreground">
            Total habits tracked • Level {localStorage.getItem("userStats") ? JSON.parse(localStorage.getItem("userStats")!).level : 1} • 
            Stored locally on this device
          </p>
        </Card>
      </div>
    </div>
  );
}
