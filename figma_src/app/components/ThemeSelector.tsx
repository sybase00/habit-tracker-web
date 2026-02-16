import { Card } from "./ui/card";
import { Check } from "lucide-react";
import { THEMES, ThemeName } from "../types";
import { motion } from "motion/react";

interface ThemeSelectorProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-foreground">Choose Your Theme</h3>
      <div className="grid gap-3">
        {Object.entries(THEMES).map(([key, theme]) => {
          const isSelected = currentTheme === key;
          return (
            <motion.button
              key={key}
              onClick={() => onThemeChange(key as ThemeName)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="text-left"
            >
              <Card
                className={`p-4 transition-all ${
                  isSelected ? "ring-2 ring-primary bg-accent/20" : "hover:bg-accent/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-foreground mb-2">{theme.name}</h4>
                    <div className="flex gap-2">
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.primary }}
                      />
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.secondary }}
                      />
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-5 h-5 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </Card>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
