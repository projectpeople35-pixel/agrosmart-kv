import React from 'react';
import {Activity, Droplets, LayoutGrid, MoreHorizontal, Sprout} from 'lucide-react';
import type {Language, NavTab} from '../types/agrosmart';

interface MobileBottomNavProps {
  activeTab: NavTab;
  language: Language;
  onSelectTab: (tab: NavTab) => void;
  onOpenMenu: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  language,
  onSelectTab,
  onOpenMenu,
}) => {
  const isMenuTabActive =
    activeTab === 'sensors' ||
    activeTab === 'report' ||
    activeTab === 'assistant' ||
    activeTab === 'learn' ||
    activeTab === 'about';

  const items: {
    id: 'dashboard' | 'detector' | 'irrigation' | 'plants' | 'menu';
    label: string;
    icon: React.ComponentType<{className?: string}>;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'dashboard',
      label: language === 'hi' ? 'होम' : 'Home',
      icon: LayoutGrid,
      active: activeTab === 'dashboard',
      onClick: () => onSelectTab('dashboard'),
    },
    {
      id: 'detector',
      label: language === 'hi' ? 'डिटेक्टर' : 'Detector',
      icon: Activity,
      active: activeTab === 'detector',
      onClick: () => onSelectTab('detector'),
    },
    {
      id: 'irrigation',
      label: language === 'hi' ? 'सिंचाई' : 'Water',
      icon: Droplets,
      active: activeTab === 'irrigation',
      onClick: () => onSelectTab('irrigation'),
    },
    {
      id: 'plants',
      label: language === 'hi' ? 'पौधे' : 'Plants',
      icon: Sprout,
      active: activeTab === 'plants',
      onClick: () => onSelectTab('plants'),
    },
    {
      id: 'menu',
      label: language === 'hi' ? 'मेनू' : 'Menu',
      icon: MoreHorizontal,
      active: isMenuTabActive,
      onClick: onOpenMenu,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#07110c]/95 backdrop-blur-md border-t border-slate-200 dark:border-emerald-950/90 px-1 py-1.5"
    >
      <div className="grid grid-cols-5 items-center">
        {items.map(({id, label, icon: Icon, active, onClick}) => (
          <button
            key={id}
            type="button"
            onClick={onClick}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[48px] rounded-xl transition-colors cursor-pointer ${
              active
                ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[11px] leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
