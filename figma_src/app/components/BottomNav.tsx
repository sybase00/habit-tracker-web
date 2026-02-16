import { Home, BarChart3, Settings } from "lucide-react";
import { motion } from "motion/react";

interface BottomNavProps {
  activeTab: "home" | "stats" | "settings";
  onTabChange: (tab: "home" | "stats" | "settings") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-inset-bottom">
      <div className="max-w-2xl mx-auto flex">
        <button
          onClick={() => onTabChange("home")}
          className="flex-1 flex flex-col items-center gap-1 py-3 relative"
        >
          {activeTab === "home" && (
            <motion.div
              layoutId="activeTab"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <Home
            className={`w-6 h-6 ${
              activeTab === "home" ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <span
            className={`text-xs ${
              activeTab === "home" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Habits
          </span>
        </button>

        <button
          onClick={() => onTabChange("stats")}
          className="flex-1 flex flex-col items-center gap-1 py-3 relative"
        >
          {activeTab === "stats" && (
            <motion.div
              layoutId="activeTab"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <BarChart3
            className={`w-6 h-6 ${
              activeTab === "stats" ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <span
            className={`text-xs ${
              activeTab === "stats" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Stats
          </span>
        </button>

        <button
          onClick={() => onTabChange("settings")}
          className="flex-1 flex flex-col items-center gap-1 py-3 relative"
        >
          {activeTab === "settings" && (
            <motion.div
              layoutId="activeTab"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <Settings
            className={`w-6 h-6 ${
              activeTab === "settings" ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <span
            className={`text-xs ${
              activeTab === "settings" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Settings
          </span>
        </button>
      </div>
    </div>
  );
}