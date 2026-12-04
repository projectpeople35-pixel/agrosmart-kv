import React, {useState} from 'react';
import {
  Bluetooth,
  BluetoothConnected,
  Cpu,
  Download,
  Globe,
  Leaf,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {UI_COPY} from '../data/translations';
import type {ConnectionMode, Language, NavTab, PlantProfile} from '../types/agrosmart';

interface TopBarProps {
  plants: PlantProfile[];
  selectedPlant: PlantProfile;
  onSelectPlant: (id: string) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  connectionMode: ConnectionMode;
  bluetoothConnected: boolean;
  bluetoothDeviceName: string | null;
  onConnectBluetooth: () => void;
  onDisconnectBluetooth: () => void;
  onToggleConnectionMode: () => void;
  onOpenTerminalDrawer: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (tab: NavTab) => void;
  onToggleMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  plants,
  selectedPlant,
  onSelectPlant,
  language,
  onChangeLanguage,
  connectionMode,
  bluetoothConnected,
  bluetoothDeviceName,
  onConnectBluetooth,
  onDisconnectBluetooth,
  onToggleConnectionMode,
  onOpenTerminalDrawer,
  isDark,
  onToggleTheme,
  onNavigate,
  onToggleMobileMenu,
}) => {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [pwaNoticeOpen, setPwaNoticeOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const t = UI_COPY[language];

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setPwaNoticeOpen(true);
  };

  return (
    <div className="w-full">
      {/* Dismissible Status Banner */}
      {!bannerDismissed && (
        <div
          className={`relative flex items-center justify-center sm:justify-between gap-2 px-8 sm:px-4 py-2 text-[11px] sm:text-xs font-medium border-b transition-colors ${
            bluetoothConnected
              ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-900 dark:bg-emerald-950/90 dark:border-emerald-600/50 dark:text-emerald-200'
              : connectionMode === 'demo'
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-800 dark:bg-[#3a1f04] dark:border-amber-700/40 dark:text-amber-200'
                : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-800 dark:bg-emerald-950/85 dark:border-emerald-700/40 dark:text-emerald-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left min-w-0">
            <span className="font-semibold leading-snug">
              {bluetoothConnected
                ? `${t.bluetoothConnectedLabel}${bluetoothDeviceName ? ` (${bluetoothDeviceName})` : ''}`
                : connectionMode === 'demo'
                  ? t.demoBanner
                  : t.liveBanner}
            </span>
            {bluetoothConnected ? (
              <button
                type="button"
                onClick={onDisconnectBluetooth}
                className="font-semibold px-2 py-0.5 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.disconnectBluetooth}
              </button>
            ) : (
              <button
                type="button"
                onClick={onConnectBluetooth}
                className="font-semibold underline underline-offset-2 hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.switchToLive}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss banner"
            className="absolute right-2 sm:static p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header className="lg:sticky lg:top-0 z-40 bg-white/95 dark:bg-[#08130e]/95 backdrop-blur-md border-b border-slate-200 dark:border-emerald-950/80 px-3.5 sm:px-4 lg:px-6 py-3">
        {/* Desktop 3-Zone Header */}
        <div className="hidden lg:flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-3 text-left cursor-pointer group min-w-0"
            >
              <div className="w-11 h-11 rounded-xl bg-[#082315] border border-emerald-500/40 flex items-center justify-center overflow-hidden shrink-0">
                {!logoError ? (
                  <img
                    src="/assets/aistudio/logo.png_95bd6168.jpg"
                    alt="AGROSMART Logo"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover scale-[1.16]"
                  />
                ) : (
                  <Leaf className="w-5 h-5 text-emerald-400" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                    AGROSMART
                  </span>
                  <span className="px-1.5 py-0.5 text-[11px] font-mono font-semibold rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                    V2.5
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">
                  {t.subtitle}
                </p>
              </div>
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.installPwa}
              </button>
            )}
          </div>

          {/* Center (Desktop): Plant Selector & Language Selector */}
          <div className="flex items-center gap-2.5">
            <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0d1c15] border border-slate-200 dark:border-emerald-900/60 text-xs">
              <span className="font-mono font-semibold text-slate-500 dark:text-emerald-400/80 whitespace-nowrap">
                {t.monitoringLabel}
              </span>
              <select
                value={selectedPlant.id}
                onChange={(e) => onSelectPlant(e.target.value)}
                aria-label="Select monitored plant"
                className="bg-transparent font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer pr-1"
              >
                {plants.map((plant) => (
                  <option
                    key={plant.id}
                    value={plant.id}
                    className="bg-white dark:bg-[#0a1711] text-slate-900 dark:text-slate-100"
                  >
                    {plant.icon} {plant.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0d1c15] border border-slate-200 dark:border-emerald-900/60 text-xs">
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as Language)}
                aria-label="Select language"
                className="bg-transparent font-medium text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-white dark:bg-[#0a1711]">
                  English
                </option>
                <option value="hi" className="bg-white dark:bg-[#0a1711]">
                  Hindi (हिन्दी)
                </option>
              </select>
            </label>
          </div>

          {/* Right (Desktop) */}
          <div className="flex items-center gap-2 shrink-0">
            {bluetoothConnected ? (
              <button
                type="button"
                onClick={onDisconnectBluetooth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BluetoothConnected className="w-3.5 h-3.5" />
                <span>{t.disconnectBluetooth}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onConnectBluetooth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bluetooth className="w-3.5 h-3.5" />
                <span>{t.connectBluetooth}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenTerminalDrawer}
              title="Open Quick Bluetooth Serial Terminal"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-emerald-300 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Terminal</span>
            </button>

            <button
              type="button"
              onClick={onToggleConnectionMode}
              title="Toggle Demo / Live Mode"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                bluetoothConnected
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                  : connectionMode === 'demo'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35 hover:bg-amber-500/25'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  bluetoothConnected || connectionMode === 'live' ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {bluetoothConnected
                ? t.bluetoothModePill
                : connectionMode === 'demo'
                  ? t.demoModePill
                  : t.liveModePill}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('sensors')}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {t.hardwareWiring}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Dark or Light mode"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.darkLabel}</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.lightLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Compact Layout (matching reference screenshot) */}
        <div className="lg:hidden space-y-2.5">
          {/* Row 1: Brand + V2.5 + Install Button */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
            >
              <div className="w-9 h-9 rounded-xl bg-[#082315] border border-emerald-500/40 flex items-center justify-center overflow-hidden shrink-0">
                {!logoError ? (
                  <img
                    src="/assets/aistudio/logo.png_95bd6168.jpg"
                    alt="AGROSMART Logo"
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover scale-[1.16]"
                  />
                ) : (
                  <Leaf className="w-4 h-4 text-emerald-400" />
                )}
              </div>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                  AGROSMART
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                  V2.5
                </span>
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Install</span>
                </button>
              )}
              <button
                type="button"
                onClick={onToggleMobileMenu}
                aria-label="Open full navigation drawer"
                className="p-2 rounded-xl border border-slate-200 dark:border-emerald-900/70 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Row 2: [🍅 ▾] [🌐 EN ▾] on left + circular/rounded icon controls on right */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <label className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#101c16] border border-slate-200 dark:border-emerald-900/60 text-sm">
                <select
                  value={selectedPlant.id}
                  onChange={(e) => onSelectPlant(e.target.value)}
                  aria-label="Select monitored plant on mobile"
                  className="bg-transparent font-semibold text-slate-900 dark:text-white focus:outline-none max-w-[92px] truncate"
                >
                  {plants.map((plant) => (
                    <option
                      key={plant.id}
                      value={plant.id}
                      className="bg-white dark:bg-[#0a1711] text-slate-900 dark:text-slate-100"
                    >
                      {plant.icon} {plant.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#101c16] border border-slate-200 dark:border-emerald-900/60 text-xs">
                <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <select
                  value={language}
                  onChange={(e) => onChangeLanguage(e.target.value as Language)}
                  aria-label="Select language on mobile"
                  className="bg-transparent font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
                >
                  <option value="en" className="bg-white dark:bg-[#0a1711]">
                    EN
                  </option>
                  <option value="hi" className="bg-white dark:bg-[#0a1711]">
                    HI
                  </option>
                </select>
              </label>
            </div>

            {/* Right icon buttons: Bluetooth, Terminal/Hardware, Theme */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={bluetoothConnected ? onDisconnectBluetooth : onConnectBluetooth}
                title={bluetoothConnected ? 'Disconnect Bluetooth' : 'Connect Bluetooth'}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                  bluetoothConnected
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : 'bg-amber-500/15 text-amber-500 border-amber-500/40'
                }`}
              >
                {bluetoothConnected ? (
                  <BluetoothConnected className="w-4 h-4" />
                ) : (
                  <Bluetooth className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenTerminalDrawer}
                title="Open Bluetooth Serial Terminal"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-[#0e1f17] text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-emerald-900/70 cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sensors')}
                title="Hardware Pinout & Sensors"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-[#0e1f17] text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-emerald-900/70 cursor-pointer"
              >
                <Cpu className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle Dark or Light mode"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-[#0e1f17] text-slate-700 dark:text-emerald-400 border border-slate-200 dark:border-emerald-900/70 cursor-pointer"
              >
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-500" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* PWA Install Guide Modal */}
      {pwaNoticeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0a1711] border border-slate-200 dark:border-emerald-900/70 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Install AGROSMART V2.5 PWA
              </h3>
              <button
                type="button"
                onClick={() => setPwaNoticeOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-emerald-950/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isIOS
                ? 'On iPhone or iPad Safari: tap the Share button at the bottom toolbar, then select "Add to Home Screen" to launch AGROSMART offline.'
                : 'Your browser supports Progressive Web App installation. Open your browser menu (⋮) and choose "Install AGROSMART" or "Add to Home Screen" to run offline with cached plant profiles.'}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setPwaNoticeOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
