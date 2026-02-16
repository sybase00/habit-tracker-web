import { Home, List, BarChart3, Grid3X3 } from 'lucide-react';

const tabs = [
  { label: 'Home', icon: Home },
  { label: 'Habits', icon: List },
  { label: 'Stats', icon: BarChart3 },
  { label: 'Life', icon: Grid3X3 },
] as const;

interface BottomNavProps {
  activeTab: number;
  onTabChange: (index: number) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="flex items-center justify-around bg-off-white border-t border-light-gray py-2">
      {tabs.map((tab, i) => {
        const Icon = tab.icon;
        const isActive = activeTab === i;
        return (
          <button
            key={tab.label}
            onClick={() => onTabChange(i)}
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-colors duration-200 ${
              isActive
                ? 'text-dark-charcoal'
                : 'text-medium-gray hover:text-muted-charcoal'
            }`}
          >
            <div
              className={`p-1 rounded-full transition-colors duration-200 ${
                isActive ? 'bg-warm-beige-light' : ''
              }`}
            >
              <Icon size={20} strokeWidth={1.5} />
            </div>
            <span className="text-xs">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
