import React, {useState} from 'react';
import {Check, Copy, Cpu, Radio, Wifi} from 'lucide-react';
import {
  ARDUINO_UNO_CODE,
  ESP32_GATEWAY_CODE,
  HARDWARE_WIRING,
} from '../data/learningAndHardware';
import type {
  ConnectionMode,
  MacroButton,
  SensorReadings,
  SerialLogEntry,
  TransportKind,
} from '../types/agrosmart';
import {BluetoothTerminal} from './BluetoothTerminal';

interface SensorMonitoringViewProps {
  connectionMode: ConnectionMode;
  onToggleConnectionMode: () => void;
  readings: SensorReadings;
  bluetoothConnected: boolean;
  bluetoothDeviceName: string | null;
  transport: TransportKind;
  bluetoothError: string | null;
  logs: SerialLogEntry[];
  macros: MacroButton[];
  onConnectBluetooth: () => void;
  onConnectUsbSerial: () => void;
  onDisconnectBluetooth: () => void;
  onSendCommand: (cmd: string) => void;
  onClearLogs: () => void;
  onUpdateMacro: (id: string, patch: Partial<MacroButton>) => void;
  onInjectTestLine: (line: string) => void;
}

export const SensorMonitoringView: React.FC<SensorMonitoringViewProps> = ({
  connectionMode,
  onToggleConnectionMode,
  readings,
  bluetoothConnected,
  bluetoothDeviceName,
  transport,
  bluetoothError,
  logs,
  macros,
  onConnectBluetooth,
  onConnectUsbSerial,
  onDisconnectBluetooth,
  onSendCommand,
  onClearLogs,
  onUpdateMacro,
  onInjectTestLine,
}) => {
  const [copiedId, setCopiedId] = useState<'uno' | 'esp32' | null>(null);
  const [gatewayIp, setGatewayIp] = useState('http://192.168.4.1/api/sensors');

  const handleCopy = async (target: 'uno' | 'esp32', code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(target);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(target);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Sensor Monitoring, Bluetooth Terminal & Hardware Pinout
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Connect directly over Web Bluetooth or USB Serial, send macro pump commands, and inspect live parsed telemetry frames.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleConnectionMode}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            connectionMode === 'live' || bluetoothConnected
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35 hover:bg-amber-500/25'
          }`}
        >
          <Radio className="w-4 h-4" />
          {bluetoothConnected
            ? 'Live Bluetooth Active'
            : connectionMode === 'live'
              ? 'Live ESP32 Active (Switch to Demo)'
              : 'Switch to Live ESP32 Mode →'}
        </button>
      </div>

      {/* Embedded Live Bluetooth Serial Terminal Panel */}
      <BluetoothTerminal
        connected={bluetoothConnected}
        deviceName={bluetoothDeviceName}
        transport={transport}
        errorMessage={bluetoothError}
        logs={logs}
        macros={macros}
        onConnectBluetooth={onConnectBluetooth}
        onConnectUsbSerial={onConnectUsbSerial}
        onDisconnect={onDisconnectBluetooth}
        onSendCommand={onSendCommand}
        onClearLogs={onClearLogs}
        onUpdateMacro={onUpdateMacro}
        onInjectTestLine={onInjectTestLine}
      />

      {/* Live Telemetry Frame Preview */}
      <div className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
            <Wifi className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold text-sm text-slate-900 dark:text-white">
              ESP32 Telemetry Endpoint & Live JSON Frame
            </h2>
            <p className="font-mono text-xs text-slate-500 dark:text-emerald-400/90 mt-0.5 break-all">
              {`{"moisture":${readings.moisture},"temp":${readings.temperature.toFixed(1)},"humidity":${readings.humidity},"lux":${Math.round(readings.sunlightLux)},"ph":${readings.soilPh.toFixed(1)},"ec":${readings.fertilityEc.toFixed(2)}}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto shrink-0">
          <input
            type="text"
            value={gatewayIp}
            onChange={(e) => setGatewayIp(e.target.value)}
            aria-label="ESP32 Gateway Endpoint URL"
            className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-900/60 font-mono text-xs text-slate-800 dark:text-slate-200 w-full sm:w-60"
          />
        </div>
      </div>

      {/* Hardware Wiring & Sensor Pinout Guide Table */}
      <section className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 overflow-hidden min-w-0">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-emerald-950/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-emerald-500 shrink-0" />
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Hardware Wiring & Sensor Pinout Guide
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
            6 Channels
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-[#07110c] border-b border-slate-200 dark:border-emerald-950/80 text-slate-500 dark:text-emerald-400/80 font-mono uppercase">
                <th className="py-3 px-4">Sensor / Module</th>
                <th className="py-3 px-4">Signal</th>
                <th className="py-3 px-4">Arduino UNO Pin</th>
                <th className="py-3 px-4">ESP32 Pin</th>
                <th className="py-3 px-4">Power</th>
                <th className="py-3 px-4">Calibration & Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-emerald-950/70">
              {HARDWARE_WIRING.map((row) => (
                <tr
                  key={row.module}
                  className="hover:bg-slate-50/80 dark:hover:bg-[#0d1c15] transition-colors"
                >
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {row.module}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {row.signalType}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {row.arduinoPin}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-cyan-700 dark:text-cyan-400 whitespace-nowrap">
                    {row.esp32Pin}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {row.power}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 min-w-[240px]">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Side-by-Side Copyable Firmware Code Boxes */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#07110c] border border-emerald-900/60 overflow-hidden flex flex-col min-w-0">
          <div className="px-4 py-3 bg-[#0a1912] border-b border-emerald-900/60 flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-emerald-400">
              1. ARDUINO UNO FIRMWARE (C++)
            </span>
            <button
              type="button"
              onClick={() => handleCopy('uno', ARDUINO_UNO_CODE)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 cursor-pointer"
            >
              {copiedId === 'uno' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-[12px] leading-relaxed font-mono text-slate-200 overflow-x-auto max-h-[420px]">
            <code>{ARDUINO_UNO_CODE}</code>
          </pre>
        </div>

        <div className="rounded-2xl bg-[#07110c] border border-emerald-900/60 overflow-hidden flex flex-col min-w-0">
          <div className="px-4 py-3 bg-[#0a1912] border-b border-emerald-900/60 flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-cyan-400">
              2. ESP32 WI-FI GATEWAY FIRMWARE (C++)
            </span>
            <button
              type="button"
              onClick={() => handleCopy('esp32', ESP32_GATEWAY_CODE)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 cursor-pointer"
            >
              {copiedId === 'esp32' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-[12px] leading-relaxed font-mono text-slate-200 overflow-x-auto max-h-[420px]">
            <code>{ESP32_GATEWAY_CODE}</code>
          </pre>
        </div>
      </section>
    </div>
  );
};
