import React from 'react';
import {
  BluetoothConnected,
  Droplets,
  Gauge,
  Power,
  RefreshCw,
  Terminal,
  Waves,
} from 'lucide-react';
import type {IrrigationState, PlantProfile, SensorReadings} from '../types/agrosmart';

interface IrrigationViewProps {
  plant: PlantProfile;
  readings: SensorReadings;
  irrigation: IrrigationState;
  bluetoothConnected: boolean;
  lastCommandTx: string | null;
  onSetMode: (mode: 'auto' | 'manual') => void;
  onTogglePump: (active: boolean) => void;
  onSetThreshold: (threshold: number) => void;
  onCommitThreshold: (threshold: number) => void;
  onRefillReservoir: () => void;
  onOpenTerminalDrawer: () => void;
}

export const IrrigationView: React.FC<IrrigationViewProps> = ({
  plant,
  readings,
  irrigation,
  bluetoothConnected,
  lastCommandTx,
  onSetMode,
  onTogglePump,
  onSetThreshold,
  onCommitThreshold,
  onRefillReservoir,
  onOpenTerminalDrawer,
}) => {
  const reservoirColor =
    irrigation.reservoirLevel > 50
      ? 'bg-cyan-500'
      : irrigation.reservoirLevel > 20
        ? 'bg-amber-500'
        : 'bg-rose-500';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Water Supply & Smart Irrigation
            </h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
              NEW
            </span>
            {bluetoothConnected && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                <BluetoothConnected className="w-3 h-3" />
                BT HARDWARE SYNC
              </span>
            )}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Automated relay drip-pump controller synced to {plant.icon} {plant.name} soil moisture ({readings.moisture}%) with live Bluetooth command transmission.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTerminalDrawer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#0e1f17] text-slate-800 dark:text-emerald-300 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            Serial Terminal
          </button>
          <button
            type="button"
            onClick={onRefillReservoir}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-700 text-white cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refill Reservoir to 100%
          </button>
        </div>
      </div>

      {lastCommandTx && (
        <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2">
          <span>{lastCommandTx}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Reservoir Visual Level Display */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Water Reservoir Tank
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ultrasonic / Float Tank Monitor
              </p>
            </div>
            <Waves className="w-5 h-5 text-cyan-500" />
          </div>

          <div className="flex items-center gap-6 justify-center py-2">
            <div className="relative w-32 h-52 rounded-2xl border-2 border-slate-300 dark:border-emerald-800 bg-slate-100 dark:bg-[#060f0b] overflow-hidden flex flex-col justify-end">
              <div
                className={`w-full transition-all duration-500 ${reservoirColor} opacity-80`}
                style={{height: `${irrigation.reservoirLevel}%`}}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-mono tabular-nums text-2xl font-bold text-slate-900 dark:text-white drop-shadow">
                  {irrigation.reservoirLevel.toFixed(0)}%
                </span>
                <span className="text-[11px] font-mono text-slate-700 dark:text-slate-200">
                  {(irrigation.reservoirLevel * 0.05).toFixed(1)} L / 5.0 L
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="block text-slate-400 font-mono uppercase text-[10px]">
                  Pump Status
                </span>
                <span
                  className={`font-bold text-sm ${
                    irrigation.pumpActive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {irrigation.pumpActive ? 'ON — Pumping' : 'OFF — Standby'}
                </span>
              </div>
              <div>
                <span className="block text-slate-400 font-mono uppercase text-[10px]">
                  Active Mode
                </span>
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase">
                  {irrigation.mode}
                </span>
              </div>
              <div>
                <span className="block text-slate-400 font-mono uppercase text-[10px]">
                  Flow Rate
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                  {irrigation.pumpActive ? `${irrigation.flowRateMlMin} mL/min` : '0 mL/min'}
                </span>
              </div>
              <div>
                <span className="block text-slate-400 font-mono uppercase text-[10px]">
                  Last Watered
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {irrigation.lastWatered}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Auto Mode Switch, Turn Pump ON/OFF Buttons & Threshold Slider */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Pump Control Mode
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Auto Mode sends <code className="font-mono">A</code> &amp; <code className="font-mono">MODE:1</code> over Bluetooth.
                </p>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-900/60">
                <button
                  type="button"
                  onClick={() => onSetMode('auto')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    irrigation.mode === 'auto'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Auto Mode
                </button>
                <button
                  type="button"
                  onClick={() => onSetMode('manual')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    irrigation.mode === 'manual'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Manual Mode
                </button>
              </div>
            </div>
          </div>

          {/* Turn Pump ON / Turn Pump OFF Buttons */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                <Power className="w-4 h-4 text-emerald-500" />
                5V Relay Submersible Water Pump
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Moisture: <strong className="text-emerald-600 dark:text-emerald-400">{readings.moisture}%</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={irrigation.reservoirLevel <= 2}
                onClick={() => onTogglePump(true)}
                className={`py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  irrigation.pumpActive
                    ? 'bg-emerald-600 text-white ring-2 ring-emerald-400/50'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/25'
                } disabled:opacity-40`}
              >
                <Droplets className="w-4 h-4" />
                Turn Pump ON
              </button>

              <button
                type="button"
                onClick={() => onTogglePump(false)}
                className={`py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  !irrigation.pumpActive
                    ? 'bg-slate-800 dark:bg-slate-700 text-white'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/40 hover:bg-rose-500/25'
                }`}
              >
                <Power className="w-4 h-4" />
                Turn Pump OFF
              </button>
            </div>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Commands: Pump ON → &quot;1&quot; &amp; &quot;PUMP:1&quot; | Pump OFF → &quot;0&quot; &amp; &quot;PUMP:0&quot;
            </p>
          </div>

          {/* Moisture Threshold Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Gauge className="w-4 h-4 text-cyan-500" />
                <span>Moisture Threshold Slider</span>
              </div>
              <span className="font-mono tabular-nums text-sm font-bold text-cyan-600 dark:text-cyan-400">
                THRESH:{irrigation.autoThreshold} (&lt; {irrigation.autoThreshold}%)
              </span>
            </div>

            <input
              type="range"
              min={15}
              max={75}
              value={irrigation.autoThreshold}
              onChange={(e) => onSetThreshold(Number(e.target.value))}
              onMouseUp={(e) => onCommitThreshold(Number((e.target as HTMLInputElement).value))}
              onTouchEnd={(e) => onCommitThreshold(Number((e.target as HTMLInputElement).value))}
              onKeyUp={(e) => onCommitThreshold(Number((e.target as HTMLInputElement).value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>15% (Succulent)</span>
              <span>
                Recommended for {plant.name}: {plant.moisture.min}%
              </span>
              <span>75% (High Moisture)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
