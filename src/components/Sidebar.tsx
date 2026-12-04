import React from 'react';
import {
  Activity,
  BookOpen,
  Cpu,
  Droplets,
  FileBarChart2,
  Home,
  Info,
  MessageSquareHeart,
  SlidersHorizontal,
  Sprout,
  X,
} from 'lucide-react';
import {UI_COPY} from '../data/translations';
import type {Language, NavTab} from '../types/agrosmart';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  healthScore: number;
  language: Language;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ORDER: {id: NavTab; icon: React.ComponentType<{className?: string}>}[] = [
  {id: 'dashboard', icon: Home},
  {id: 'plants', icon: Sprout},
  {id: 'detector', icon: SlidersHorizontal},
  {id: 'irrigation', icon: Droplets},
  {id: 'sensors', icon: Cpu},
  {id: 'report', icon: FileBarChart2},
  {id: 'assistant', icon: MessageSquareHeart},
  {id: 'learn', icon: BookOpen},
  {id: 'about', icon: Info},
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  healthScore,
  language,
  mobileOpen,
  onCloseMobile,
}) => {
  const t = UI_COPY[language];

  const barColor =
    healthScore >= 80
      ? 'bg-emerald-500'
      : healthScore >= 55
        ? 'bg-amber-500'
        : 'bg-rose-500';

  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-[#07110c] border-r border-slate-200 dark:border-emerald-950/80">
      {/* Top Health Gauge Widget */}
      <div className="p-4 border-b border-slate-200 dark:border-emerald-950/80">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span>{t.plantHealth}:</span>
          </div>
          <span className="font-mono tabular-nums text-xs font-bold text-emerald-700 dark:text-emerald-400">
            {healthScore} / 100
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-emerald-950 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{width: `${healthScore}%`}}
          />
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="flex items-center justify-between px-2 mb-3">
          <span className="text-[11px] font-mono font-semibold tracking-wider text-slate-400 dark:text-emerald-400/70">
            {t.mainNavigation}
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1 rounded text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {NAV_ORDER.map(({id, icon: Icon}) => {
            const item = t.navItems[id];
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectTab(id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-600/12 dark:bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-white'
                    : 'border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0c1b14]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-[#0d1f17] text-slate-500 dark:text-emerald-400/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[13px] font-semibold truncate">{item.title}</span>
                    {item.badge && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-mono font-bold rounded shrink-0 ${
                          item.badge === 'CORE'
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Badge */}
      <div className="p-3.5 border-t border-slate-200 dark:border-emerald-950/80 bg-slate-50 dark:bg-[#060f0b]">
        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-emerald-300/80 font-medium">
          {t.footerBadge}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 h-[calc(100vh-65px)] sticky top-[65px]">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
