import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bluetooth,
  BluetoothConnected,
  BluetoothOff,
  CheckCircle2,
  Cpu,
  Droplets,
  FlaskConical,
  Sprout,
  Sun,
  Terminal,
  Thermometer,
  Wind,
} from 'lucide-react';
import {UI_COPY} from '../data/translations';
import type {
  ConnectionMode,
  Language,
  MetricEvaluation,
  NavTab,
  PlantProfile,
  TransportKind,
} from '../types/agrosmart';

interface DashboardViewProps {
  plant: PlantProfile;
  evaluations: MetricEvaluation[];
  overallScore: number;
  healthLabel: string;
  connectionMode: ConnectionMode;
  bluetoothConnected: boolean;
  bluetoothDeviceName: string | null;
  transport: TransportKind;
  language: Language;
  onNavigate: (tab: NavTab) => void;
  onConnectBluetooth: () => void;
  onDisconnectBluetooth: () => void;
  onOpenTerminalDrawer: () => void;
}

const METRIC_ICONS: Record<MetricEvaluation['key'], React.ComponentType<{className?: string}>> = {
  moisture: Droplets,
  sunlightLux: Sun,
  temperature: Thermometer,
  humidity: Wind,
  soilPh: FlaskConical,
  fertilityEc: Sprout,
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  plant,
  evaluations,
  overallScore,
  healthLabel,
  connectionMode,
  bluetoothConnected,
  bluetoothDeviceName,
  transport,
  language,
  onNavigate,
  onConnectBluetooth,
  onDisconnectBluetooth,
  onOpenTerminalDrawer,
}) => {
  const t = UI_COPY[language];
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (overallScore / 100) * circumference;

  const ringColor =
    overallScore >= 80 ? '#10b981' : overallScore >= 55 ? '#f59e0b' : '#ef4444';

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner + Circular Health Score Card */}
      <section className="rounded-2xl bg-gradient-to-br from-emerald-950 via-[#0a1d14] to-[#08120e] text-white border border-emerald-800/40 p-4 sm:p-6 lg:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          <div className="lg:col-span-8 space-y-3 sm:space-y-4 min-w-0">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              {t.heroKicker}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {t.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('detector')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full sm:rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
              >
                {t.checkDetectorBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('irrigation')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full sm:rounded-xl text-sm font-semibold bg-blue-600/90 hover:bg-blue-600 sm:bg-white/10 sm:hover:bg-white/15 text-white border border-blue-400/30 sm:border-white/15 transition-colors cursor-pointer"
              >
                <Droplets className="w-4 h-4 text-cyan-200 shrink-0" />
                {t.waterSupplyBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('plants')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full sm:rounded-xl text-sm font-semibold bg-emerald-900/50 hover:bg-emerald-800/60 text-emerald-200 border border-emerald-700/50 transition-colors cursor-pointer"
              >
                <span>{plant.icon}</span>
                {t.changePlantBtn} ({plant.name})
              </button>
            </div>
          </div>

          {/* Right: Circular Health Score Ring */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-[#07130d]/90 border border-emerald-800/50 p-5">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="rgba(16, 185, 129, 0.16)"
                  strokeWidth="10"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono tabular-nums text-2xl font-bold text-white">
                  {overallScore} <span className="text-sm text-slate-400">/ 100</span>
                </span>
                <span className="text-[10px] font-mono tracking-wider text-emerald-300 mt-0.5">
                  {t.healthScoreLabel}
                </span>
              </div>
            </div>

            <div className="mt-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                <span>{plant.icon}</span>
                <span>{plant.name}</span>
                <span className="text-slate-400">—</span>
                <span
                  className={
                    overallScore >= 80
                      ? 'text-emerald-400'
                      : overallScore >= 55
                        ? 'text-amber-400'
                        : 'text-rose-400'
                  }
                >
                  {t.healthWord}: {healthLabel}
                </span>
              </div>
              <p className="text-xs text-slate-400 italic mt-0.5">{plant.scientificName}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Environmental Metrics 6-Card Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {t.liveMetricsTitle}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {plant.icon} {plant.name} · {plant.sunlightCategory}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {evaluations.map((metric) => {
            const Icon = METRIC_ICONS[metric.key];
            const isOptimal = metric.status === 'OPTIMAL';
            const isLow = metric.status === 'LOW';

            return (
              <div
                key={metric.key}
                className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-emerald-500/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {metric.label}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {metric.sensorModel}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border shrink-0 ${
                      isOptimal
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                        : isLow
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {isOptimal ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {metric.status}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white">
                      {metric.displayValue}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {t.targetPrefix}: {metric.targetText}
                    </span>
                  </div>
                  {metric.secondaryValue && (
                    <p className="mt-1 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                      {metric.secondaryValue}
                    </p>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-emerald-950/70">
                  {metric.advice}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom 2-Column Row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Left: Daily Care Recommendations */}
        <div className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {t.dailyCareTitle} {plant.name}
              </h2>
              <span className="text-xl" aria-hidden="true">
                {plant.icon}
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400 mb-1">
                  <Droplets className="w-4 h-4" />
                  <span>{t.wateringGuide}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {plant.wateringGuide}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                  <Sun className="w-4 h-4" />
                  <span>{t.sunlightGuide}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {plant.sunlightGuide}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  <Sprout className="w-4 h-4" />
                  <span>{t.soilFeeding}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {plant.soilGuide}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Microcontroller Connection Status (Green Live Bluetooth Card when connected) */}
        <div
          className={`rounded-xl p-6 flex flex-col justify-between gap-5 border transition-colors ${
            bluetoothConnected
              ? 'bg-emerald-500/10 dark:bg-emerald-950/40 border-emerald-500/60'
              : 'bg-white dark:bg-[#0b1611] border-slate-200 dark:border-emerald-950/90'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {t.mcuStatusTitle}
                </h2>
              </div>
              {bluetoothConnected ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40">
                  <BluetoothConnected className="w-3.5 h-3.5" />
                  LIVE BLUETOOTH CONNECTED
                </span>
              ) : (
                <Cpu className="w-5 h-5 text-emerald-500" />
              )}
            </div>

            <dl className="divide-y divide-slate-100 dark:divide-emerald-950/70 text-sm">
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400 text-xs">{t.activeSource}</dt>
                <dd className="font-semibold text-slate-900 dark:text-white text-xs">
                  {bluetoothConnected
                    ? `Live Serial Bridge (${transport.toUpperCase()})`
                    : connectionMode === 'demo'
                      ? 'Simulated Botanical Telemetry Engine'
                      : 'ESP32 Wi-Fi Gateway + Arduino UNO'}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400 text-xs">{t.hardwareId}</dt>
                <dd className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  {bluetoothConnected
                    ? bluetoothDeviceName || 'ESP32-AGROSMART-BLE'
                    : connectionMode === 'demo'
                      ? 'SIM-KV-AMBERNATH-01'
                      : 'ESP32-WROOM-32 · 192.168.4.1'}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400 text-xs">
                  {t.connectionIntegrity}
                </dt>
                <dd className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {bluetoothConnected
                    ? 'Live Bluetooth Stream Active'
                    : connectionMode === 'demo'
                      ? '100% Stable (Demo Mode)'
                      : '99.4% Packet Sync (2000ms)'}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400 text-xs">
                  {t.currentSensorRule}
                </dt>
                <dd className="font-mono text-xs text-slate-700 dark:text-slate-200">
                  {plant.name}: {plant.moisture.min}–{plant.moisture.max}% Moisture
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {bluetoothConnected ? (
              <button
                type="button"
                onClick={onDisconnectBluetooth}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
              >
                <BluetoothOff className="w-3.5 h-3.5" />
                <span>Disconnect Bluetooth</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onConnectBluetooth}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer"
              >
                <Bluetooth className="w-3.5 h-3.5" />
                <span>Connect Bluetooth</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenTerminalDrawer}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-emerald-300 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/40 transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Serial Terminal</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sensors')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/40 transition-colors cursor-pointer"
            >
              <span>{t.pinoutGuide}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
