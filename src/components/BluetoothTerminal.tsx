import React, {useEffect, useRef, useState} from 'react';
import {
  Bluetooth,
  BluetoothOff,
  Edit3,
  Send,
  Terminal,
  Trash2,
  Usb,
  X,
} from 'lucide-react';
import type {MacroButton, SerialLogEntry, TransportKind} from '../types/agrosmart';

interface BluetoothTerminalProps {
  connected: boolean;
  deviceName: string | null;
  transport: TransportKind;
  errorMessage: string | null;
  logs: SerialLogEntry[];
  macros: MacroButton[];
  onConnectBluetooth: () => void;
  onConnectUsbSerial: () => void;
  onDisconnect: () => void;
  onSendCommand: (cmd: string) => void;
  onClearLogs: () => void;
  onUpdateMacro: (id: string, patch: Partial<MacroButton>) => void;
  onInjectTestLine: (line: string) => void;
  compact?: boolean;
}

const SAMPLE_TEST_LINES = [
  {label: 'CSV Packet (45%, 28.5°C, 62%, 74%)', line: '45,28.5,62.0,74,1,1,40,6.4'},
  {label: 'Soil Moisture : 34 %', line: 'Soil Moisture : 34 %'},
  {label: 'Temperature : 31.2 C', line: 'Temperature : 31.2 C'},
  {label: 'Humidity : 58.0 %', line: 'Humidity : 58.0 %'},
  {label: 'Sunlight (LDR): 82 %', line: 'Sunlight (LDR): 82 %'},
  {label: 'Water Pump : ON', line: 'Water Pump : ON'},
  {label: 'Mode : AUTO', line: 'Mode : AUTO'},
];

export const BluetoothTerminal: React.FC<BluetoothTerminalProps> = ({
  connected,
  deviceName,
  transport,
  errorMessage,
  logs,
  macros,
  onConnectBluetooth,
  onConnectUsbSerial,
  onDisconnect,
  onSendCommand,
  onClearLogs,
  onUpdateMacro,
  onInjectTestLine,
  compact = false,
}) => {
  const [commandInput, setCommandInput] = useState('');
  const [editingMacros, setEditingMacros] = useState(false);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commandInput.trim();
    if (!trimmed) return;
    onSendCommand(trimmed);
    setCommandInput('');
  };

  const handleMacroClick = (macro: MacroButton) => {
    if (macro.action === 'clear') {
      onClearLogs();
      return;
    }
    onSendCommand(macro.command);
  };

  return (
    <div className="rounded-2xl bg-[#07110c] border border-emerald-900/70 text-slate-100 overflow-hidden flex flex-col">
      {/* Terminal Top Header */}
      <div className="px-4 py-3 bg-[#0a1912] border-b border-emerald-900/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              connected
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Terminal className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-sm font-bold text-white truncate">
                Bluetooth Serial Terminal
              </h3>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap ${
                  connected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {connected
                  ? `CONNECTED · ${transport.toUpperCase()}`
                  : 'DISCONNECTED'}
              </span>
            </div>
            <p className="text-[11px] font-mono text-slate-400 truncate">
              {connected && deviceName
                ? `Active Device: ${deviceName}`
                : 'Supports Nordic UART (6e400001...), ESP32 BLE (4fafc201...), & USB Serial'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!connected ? (
            <>
              <button
                type="button"
                onClick={onConnectBluetooth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                <Bluetooth className="w-3.5 h-3.5" />
                Connect Bluetooth
              </button>
              <button
                type="button"
                onClick={onConnectUsbSerial}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 transition-colors cursor-pointer"
              >
                <Usb className="w-3.5 h-3.5" />
                USB Serial
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onDisconnect}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 transition-colors cursor-pointer"
            >
              <BluetoothOff className="w-3.5 h-3.5" />
              Disconnect
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="px-4 py-2 bg-rose-950/70 border-b border-rose-800/60 text-xs text-rose-200 flex items-center justify-between gap-2">
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 6 Customizable One-Tap Macro Buttons */}
      <div className="px-4 py-3 bg-[#08150f] border-b border-emerald-950 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-semibold text-emerald-400/90 uppercase">
            One-Tap Hardware Macros
          </span>
          <button
            type="button"
            onClick={() => setEditingMacros((prev) => !prev)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-emerald-300 cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
            {editingMacros ? 'Done Editing' : 'Customize Macros'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {macros.map((macro) =>
            editingMacros && macro.action !== 'clear' ? (
              <div
                key={macro.id}
                className="p-2 rounded-lg bg-[#0d2117] border border-emerald-800/70 space-y-1"
              >
                <input
                  type="text"
                  value={macro.label}
                  onChange={(e) => onUpdateMacro(macro.id, {label: e.target.value})}
                  aria-label="Macro label"
                  className="w-full px-1.5 py-1 rounded bg-[#06100b] border border-emerald-900 text-[11px] text-white"
                />
                <input
                  type="text"
                  value={macro.command}
                  onChange={(e) => onUpdateMacro(macro.id, {command: e.target.value})}
                  aria-label="Macro command"
                  className="w-full px-1.5 py-1 rounded bg-[#06100b] border border-emerald-900 font-mono text-[11px] text-emerald-300"
                />
              </div>
            ) : (
              <button
                key={macro.id}
                type="button"
                onClick={() => handleMacroClick(macro)}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors text-left truncate cursor-pointer ${
                  macro.action === 'clear'
                    ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-700'
                    : macro.command === '1'
                      ? 'bg-emerald-600/20 hover:bg-emerald-600/35 text-emerald-300 border-emerald-500/40'
                      : macro.command === '0'
                        ? 'bg-rose-600/15 hover:bg-rose-600/30 text-rose-300 border-rose-500/40'
                        : 'bg-[#0b1f16] hover:bg-[#112d20] text-cyan-300 border-emerald-800/60'
                }`}
                title={macro.action === 'clear' ? 'Clear serial console' : `Send "${macro.command}"`}
              >
                {macro.label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Serial Console Output */}
      <div
        ref={logContainerRef}
        className={`flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5 bg-[#050c08] ${
          compact ? 'h-56' : 'h-72'
        }`}
      >
        {logs.length === 0 ? (
          <p className="text-slate-500">
            Serial terminal cleared. Waiting for Bluetooth / USB Serial packets or command input...
          </p>
        ) : (
          logs.map((entry) => (
            <div key={entry.id} className="flex items-start gap-2.5 leading-relaxed">
              <span className="text-slate-500 shrink-0 tabular-nums">{entry.timestamp}</span>
              <span
                className={`px-1.5 py-0.2 rounded text-[10px] font-bold shrink-0 ${
                  entry.direction === 'rx'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : entry.direction === 'tx'
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {entry.direction.toUpperCase()}
              </span>
              <span
                className={`break-all ${
                  entry.direction === 'rx'
                    ? 'text-emerald-200'
                    : entry.direction === 'tx'
                      ? 'text-cyan-200'
                      : 'text-slate-300'
                }`}
              >
                {entry.text}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Test Parser Quick-Inject Strip */}
      <div className="px-4 py-2 bg-[#08140e] border-t border-emerald-950 flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-mono text-slate-400 uppercase mr-1">
          Test Serial Parser:
        </span>
        {SAMPLE_TEST_LINES.map((sample) => (
          <button
            key={sample.line}
            type="button"
            onClick={() => onInjectTestLine(sample.line)}
            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/25 cursor-pointer"
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* Manual Command Input Box */}
      <form
        onSubmit={handleSendSubmit}
        className="p-2.5 sm:p-3 bg-[#0a1912] border-t border-emerald-900/70 flex items-center gap-2"
      >
        <input
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder='Command (1, 0, A, S, PUMP:1)...'
          className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-[#050c08] border border-emerald-900/70 font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="button"
          onClick={onClearLogs}
          title="Clear Serial Log"
          className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          Send
        </button>
      </form>
    </div>
  );
};

interface BluetoothDrawerProps extends BluetoothTerminalProps {
  open: boolean;
  onClose: () => void;
}

export const BluetoothTerminalDrawer: React.FC<BluetoothDrawerProps> = ({
  open,
  onClose,
  ...terminalProps
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65">
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div className="w-full max-w-2xl bg-[#07110c] border-l border-emerald-900/70 h-full overflow-y-auto p-4 sm:p-6 flex flex-col gap-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Quick Bluetooth Serial Terminal & Live Controller
            </h2>
            <p className="text-xs text-slate-400">
              Incoming packets auto-update Dashboard cards and Pump controls in real time.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal drawer"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-emerald-950/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BluetoothTerminal {...terminalProps} />
      </div>
    </div>
  );
};
