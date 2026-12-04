import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AboutProjectView} from './components/AboutProjectView';
import {BluetoothTerminalDrawer} from './components/BluetoothTerminal';
import {CareAssistantView} from './components/CareAssistantView';
import {DashboardView} from './components/DashboardView';
import {HealthReportView} from './components/HealthReportView';
import {IrrigationView} from './components/IrrigationView';
import {LearnToGrowView} from './components/LearnToGrowView';
import {MobileBottomNav} from './components/MobileBottomNav';
import {PlantSelectorView} from './components/PlantSelectorView';
import {RequirementDetectorView} from './components/RequirementDetectorView';
import {SensorMonitoringView} from './components/SensorMonitoringView';
import {Sidebar} from './components/Sidebar';
import {TopBar} from './components/TopBar';
import {DEFAULT_PLANTS} from './data/plants';
import type {
  ConnectionMode,
  IrrigationState,
  Language,
  MacroButton,
  NavTab,
  PlantProfile,
  SensorReadings,
  SerialLogEntry,
  TransportKind,
} from './types/agrosmart';
import {HardwareSerialBridge, parseSerialLine} from './utils/bluetoothService';
import {createOptimalReadingsForPlant, evaluatePlantMetrics} from './utils/healthEngine';

const CUSTOM_PLANTS_STORAGE_KEY = 'agrosmart_custom_plants_v25';
const MACROS_STORAGE_KEY = 'agrosmart_bt_macros_v25';

const DEFAULT_MACROS: MacroButton[] = [
  {id: 'm1', label: 'M1: Pump ON [1]', command: '1'},
  {id: 'm2', label: 'M2: Pump OFF [0]', command: '0'},
  {id: 'm3', label: 'M3: Auto Mode [A]', command: 'A'},
  {id: 'm4', label: 'M4: Read Sensors [S]', command: 'S'},
  {id: 'm5', label: 'M5: Status', command: 'STATUS'},
  {id: 'm6', label: 'M6: Clear Log', command: '', action: 'clear'},
];

function nowTimeStamp() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const [customPlants, setCustomPlants] = useState<PlantProfile[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_PLANTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as PlantProfile[]) : [];
    } catch {
      return [];
    }
  });

  const [macros, setMacros] = useState<MacroButton[]>(() => {
    try {
      const saved = localStorage.getItem(MACROS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MacroButton[]) : DEFAULT_MACROS;
    } catch {
      return DEFAULT_MACROS;
    }
  });

  const plants = useMemo(() => [...DEFAULT_PLANTS, ...customPlants], [customPlants]);

  const [selectedPlantId, setSelectedPlantId] = useState<string>('tomato');
  const selectedPlant = useMemo(
    () => plants.find((p) => p.id === selectedPlantId) ?? plants[0],
    [plants, selectedPlantId]
  );

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [language, setLanguage] = useState<Language>('en');
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('demo');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [terminalDrawerOpen, setTerminalDrawerOpen] = useState<boolean>(false);

  const [readings, setReadings] = useState<SensorReadings>(() =>
    createOptimalReadingsForPlant(DEFAULT_PLANTS[0])
  );

  const [irrigation, setIrrigation] = useState<IrrigationState>({
    reservoirLevel: 84,
    mode: 'auto',
    pumpActive: false,
    autoThreshold: 45,
    lastWatered: 'Today, 07:30 AM',
    flowRateMlMin: 240,
  });

  // Bluetooth & Serial Terminal state
  const bridgeRef = useRef<HardwareSerialBridge | null>(null);
  if (!bridgeRef.current) {
    bridgeRef.current = new HardwareSerialBridge();
  }
  const [bluetoothConnected, setBluetoothConnected] = useState(false);
  const [bluetoothDeviceName, setBluetoothDeviceName] = useState<string | null>(null);
  const [transport, setTransport] = useState<TransportKind>('none');
  const [bluetoothError, setBluetoothError] = useState<string | null>(null);
  const [lastCommandTx, setLastCommandTx] = useState<string | null>(null);
  const [serialLogs, setSerialLogs] = useState<SerialLogEntry[]>([
    {
      id: 'init-1',
      timestamp: nowTimeStamp(),
      direction: 'sys',
      text: 'AGROSMART Built-in Bluetooth Serial Terminal ready. Pair BLE (Nordic UART / ESP32) or USB Serial, or test CSV/labeled packets below.',
    },
  ]);

  const appendLog = useCallback((direction: SerialLogEntry['direction'], text: string) => {
    setSerialLogs((prev) => [
      ...prev.slice(-149),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: nowTimeStamp(),
        direction,
        text,
      },
    ]);
  }, []);

  const handleIncomingLine = useCallback(
    (line: string) => {
      appendLog('rx', line);
      const parsed = parseSerialLine(line);
      if (parsed.matched) {
        if (Object.keys(parsed.sensorPatch).length > 0) {
          setReadings((prev) => ({...prev, ...parsed.sensorPatch}));
        }
        if (Object.keys(parsed.irrigationPatch).length > 0) {
          setIrrigation((prev) => ({
            ...prev,
            ...parsed.irrigationPatch,
            lastWatered:
              parsed.irrigationPatch.pumpActive === true
                ? 'Live Hardware (Active)'
                : prev.lastWatered,
          }));
        }
      }
    },
    [appendLog]
  );

  // Wire bridge callbacks cleanly
  useEffect(() => {
    const bridge = bridgeRef.current;
    if (!bridge) return;
    bridge.onLine = handleIncomingLine;
    bridge.onStatus = (msg) => appendLog('sys', msg);
    bridge.onDisconnect = () => {
      setBluetoothConnected(false);
      setBluetoothDeviceName(null);
      setTransport('none');
      setConnectionMode('demo');
      appendLog('sys', 'Hardware disconnected. Returned to Demo Mode.');
    };
  }, [appendLog, handleIncomingLine]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Persist custom plants and macros
  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PLANTS_STORAGE_KEY, JSON.stringify(customPlants));
    } catch {
      // ignore
    }
  }, [customPlants]);

  useEffect(() => {
    try {
      localStorage.setItem(MACROS_STORAGE_KEY, JSON.stringify(macros));
    } catch {
      // ignore
    }
  }, [macros]);

  const sendHardwareCommands = useCallback(
    async (commands: string[]) => {
      const bridge = bridgeRef.current;
      for (const cmd of commands) {
        appendLog('tx', cmd);
        if (bridge && bridge.isConnected()) {
          try {
            await bridge.sendCommand(cmd);
          } catch (err) {
            const msg = err instanceof Error ? err.message : 'Failed to send command over Bluetooth.';
            setBluetoothError(msg);
            appendLog('sys', `TX Error: ${msg}`);
          }
        }
      }
      setLastCommandTx(
        bridge && bridge.isConnected()
          ? `Sent via Bluetooth: ${commands.join(' & ')}`
          : `Queued (Connect Bluetooth to transmit to hardware): ${commands.join(' & ')}`
      );
    },
    [appendLog]
  );

  const handleConnectBluetooth = async () => {
    const bridge = bridgeRef.current;
    if (!bridge) return;
    setBluetoothError(null);
    try {
      const res = await bridge.connectBluetooth();
      setBluetoothConnected(true);
      setBluetoothDeviceName(res.deviceName);
      setTransport(res.transport);
      setConnectionMode('bluetooth');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not pair Bluetooth device.';
      setBluetoothError(message);
      appendLog('sys', `Bluetooth Info: ${message}`);
      setTerminalDrawerOpen(true);
    }
  };

  const handleConnectUsbSerial = async () => {
    const bridge = bridgeRef.current;
    if (!bridge) return;
    setBluetoothError(null);
    try {
      const res = await bridge.connectUsbSerial(9600);
      setBluetoothConnected(true);
      setBluetoothDeviceName(res.deviceName);
      setTransport(res.transport);
      setConnectionMode('bluetooth');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not open USB Serial port.';
      setBluetoothError(message);
      appendLog('sys', `USB Serial Info: ${message}`);
    }
  };

  const handleDisconnectBluetooth = async () => {
    const bridge = bridgeRef.current;
    if (bridge) {
      await bridge.disconnect();
    }
    setBluetoothConnected(false);
    setBluetoothDeviceName(null);
    setTransport('none');
    setConnectionMode('demo');
    appendLog('sys', 'Disconnected from Bluetooth / Serial device.');
  };

  const handleSelectPlant = (plantId: string) => {
    setSelectedPlantId(plantId);
    const next = plants.find((p) => p.id === plantId);
    if (next && !bluetoothConnected) {
      setReadings(createOptimalReadingsForPlant(next));
      setIrrigation((prev) => ({
        ...prev,
        autoThreshold: Math.max(15, Math.min(75, next.moisture.min - 5)),
      }));
    }
  };

  const handleAddPlant = (newPlant: PlantProfile) => {
    setCustomPlants((prev) => [newPlant, ...prev]);
    setSelectedPlantId(newPlant.id);
    if (!bluetoothConnected) {
      setReadings(createOptimalReadingsForPlant(newPlant));
    }
  };

  const handleSetIrrigationMode = (mode: 'auto' | 'manual') => {
    setIrrigation((prev) => ({...prev, mode}));
    if (mode === 'auto') {
      void sendHardwareCommands(['A', 'MODE:1']);
    } else {
      void sendHardwareCommands(['MODE:0']);
    }
  };

  const handleTogglePump = (active: boolean) => {
    setIrrigation((prev) => ({
      ...prev,
      mode: 'manual',
      pumpActive: active,
      lastWatered: active ? 'Just now (Manual)' : prev.lastWatered,
    }));
    if (active) {
      void sendHardwareCommands(['1', 'PUMP:1']);
    } else {
      void sendHardwareCommands(['0', 'PUMP:0']);
    }
  };

  const handleUpdateMacro = (id: string, patch: Partial<MacroButton>) => {
    setMacros((prev) => prev.map((m) => (m.id === id ? {...m, ...patch} : m)));
  };

  // Simulation loop when not driven by live hardware packets
  useEffect(() => {
    const timer = setInterval(() => {
      if (bluetoothConnected) return;

      setIrrigation((prev) => {
        if (prev.mode === 'auto') {
          if (readings.moisture < prev.autoThreshold && prev.reservoirLevel > 5 && !prev.pumpActive) {
            return {...prev, pumpActive: true, lastWatered: 'Just now (Auto)'};
          }
          if (
            (readings.moisture >= selectedPlant.moisture.min + 8 || prev.reservoirLevel <= 2) &&
            prev.pumpActive
          ) {
            return {...prev, pumpActive: false};
          }
        }

        if (prev.pumpActive && prev.reservoirLevel > 0) {
          return {
            ...prev,
            reservoirLevel: Math.max(0, Number((prev.reservoirLevel - 1.2).toFixed(1))),
          };
        }
        return prev;
      });

      setReadings((prev) => {
        let nextMoisture = prev.moisture;
        if (irrigation.pumpActive && irrigation.reservoirLevel > 0) {
          nextMoisture = Math.min(100, Number((prev.moisture + 1.8).toFixed(0)));
        }

        if (connectionMode === 'live') {
          const tempJitter = (Math.random() - 0.5) * 0.4;
          const luxJitter = Math.round((Math.random() - 0.5) * 350);
          return {
            ...prev,
            moisture: nextMoisture,
            temperature: Number((prev.temperature + tempJitter).toFixed(1)),
            sunlightLux: Math.max(500, prev.sunlightLux + luxJitter),
          };
        }

        if (nextMoisture !== prev.moisture) {
          return {...prev, moisture: nextMoisture};
        }
        return prev;
      });
    }, 1800);

    return () => clearInterval(timer);
  }, [
    bluetoothConnected,
    connectionMode,
    irrigation.pumpActive,
    irrigation.reservoirLevel,
    readings.moisture,
    selectedPlant.moisture.min,
  ]);

  const {evaluations, overallScore, healthLabel} = useMemo(
    () => evaluatePlantMetrics(selectedPlant, readings, language),
    [selectedPlant, readings, language]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#060d0a] dark:text-slate-100 transition-colors overflow-x-hidden">
      <TopBar
        plants={plants}
        selectedPlant={selectedPlant}
        onSelectPlant={handleSelectPlant}
        language={language}
        onChangeLanguage={setLanguage}
        connectionMode={connectionMode}
        bluetoothConnected={bluetoothConnected}
        bluetoothDeviceName={bluetoothDeviceName}
        onConnectBluetooth={() => void handleConnectBluetooth()}
        onDisconnectBluetooth={() => void handleDisconnectBluetooth()}
        onToggleConnectionMode={() => {
          if (bluetoothConnected) {
            void handleDisconnectBluetooth();
          } else {
            setConnectionMode((prev) => (prev === 'demo' ? 'live' : 'demo'));
          }
        }}
        onOpenTerminalDrawer={() => setTerminalDrawerOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={setActiveTab}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      <div className="flex flex-1 min-w-0">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          healthScore={overallScore}
          language={language}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 w-full p-3.5 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-[1440px] mx-auto overflow-x-hidden">
          {activeTab === 'dashboard' && (
            <DashboardView
              plant={selectedPlant}
              evaluations={evaluations}
              overallScore={overallScore}
              healthLabel={healthLabel}
              connectionMode={connectionMode}
              bluetoothConnected={bluetoothConnected}
              bluetoothDeviceName={bluetoothDeviceName}
              transport={transport}
              language={language}
              onNavigate={setActiveTab}
              onConnectBluetooth={() => void handleConnectBluetooth()}
              onDisconnectBluetooth={() => void handleDisconnectBluetooth()}
              onOpenTerminalDrawer={() => setTerminalDrawerOpen(true)}
            />
          )}

          {activeTab === 'plants' && (
            <PlantSelectorView
              plants={plants}
              selectedPlantId={selectedPlant.id}
              onSelectPlant={handleSelectPlant}
              onAddPlant={handleAddPlant}
            />
          )}

          {activeTab === 'detector' && (
            <RequirementDetectorView
              plant={selectedPlant}
              readings={readings}
              evaluations={evaluations}
              overallScore={overallScore}
              onUpdateReadings={setReadings}
            />
          )}

          {activeTab === 'irrigation' && (
            <IrrigationView
              plant={selectedPlant}
              readings={readings}
              irrigation={irrigation}
              bluetoothConnected={bluetoothConnected}
              lastCommandTx={lastCommandTx}
              onSetMode={handleSetIrrigationMode}
              onTogglePump={handleTogglePump}
              onSetThreshold={(autoThreshold) =>
                setIrrigation((prev) => ({...prev, autoThreshold}))
              }
              onCommitThreshold={(autoThreshold) =>
                void sendHardwareCommands([`THRESH:${autoThreshold}`])
              }
              onRefillReservoir={() =>
                setIrrigation((prev) => ({...prev, reservoirLevel: 100}))
              }
              onOpenTerminalDrawer={() => setTerminalDrawerOpen(true)}
            />
          )}

          {activeTab === 'sensors' && (
            <SensorMonitoringView
              connectionMode={connectionMode}
              onToggleConnectionMode={() => {
                if (bluetoothConnected) {
                  void handleDisconnectBluetooth();
                } else {
                  setConnectionMode((prev) => (prev === 'demo' ? 'live' : 'demo'));
                }
              }}
              readings={readings}
              bluetoothConnected={bluetoothConnected}
              bluetoothDeviceName={bluetoothDeviceName}
              transport={transport}
              bluetoothError={bluetoothError}
              logs={serialLogs}
              macros={macros}
              onConnectBluetooth={() => void handleConnectBluetooth()}
              onConnectUsbSerial={() => void handleConnectUsbSerial()}
              onDisconnectBluetooth={() => void handleDisconnectBluetooth()}
              onSendCommand={(cmd) => {
                const upper = cmd.trim().toUpperCase();
                if (upper === '1' || upper === 'PUMP:1') {
                  setIrrigation((p) => ({...p, pumpActive: true, mode: 'manual'}));
                } else if (upper === '0' || upper === 'PUMP:0') {
                  setIrrigation((p) => ({...p, pumpActive: false, mode: 'manual'}));
                } else if (upper === 'A' || upper === 'MODE:1') {
                  setIrrigation((p) => ({...p, mode: 'auto'}));
                }
                void sendHardwareCommands([cmd]);
              }}
              onClearLogs={() => setSerialLogs([])}
              onUpdateMacro={handleUpdateMacro}
              onInjectTestLine={handleIncomingLine}
            />
          )}

          {activeTab === 'report' && (
            <HealthReportView
              plant={selectedPlant}
              readings={readings}
              evaluations={evaluations}
              overallScore={overallScore}
              healthLabel={healthLabel}
            />
          )}

          {activeTab === 'assistant' && (
            <CareAssistantView
              plant={selectedPlant}
              readings={readings}
              language={language}
            />
          )}

          {activeTab === 'learn' && <LearnToGrowView />}

          {activeTab === 'about' && <AboutProjectView />}
        </main>
      </div>

      {/* Quick Bluetooth Serial Terminal Drawer */}
      <BluetoothTerminalDrawer
        open={terminalDrawerOpen}
        onClose={() => setTerminalDrawerOpen(false)}
        connected={bluetoothConnected}
        deviceName={bluetoothDeviceName}
        transport={transport}
        errorMessage={bluetoothError}
        logs={serialLogs}
        macros={macros}
        onConnectBluetooth={() => void handleConnectBluetooth()}
        onConnectUsbSerial={() => void handleConnectUsbSerial()}
        onDisconnect={() => void handleDisconnectBluetooth()}
        onSendCommand={(cmd) => {
          const upper = cmd.trim().toUpperCase();
          if (upper === '1' || upper === 'PUMP:1') {
            setIrrigation((p) => ({...p, pumpActive: true, mode: 'manual'}));
          } else if (upper === '0' || upper === 'PUMP:0') {
            setIrrigation((p) => ({...p, pumpActive: false, mode: 'manual'}));
          } else if (upper === 'A' || upper === 'MODE:1') {
            setIrrigation((p) => ({...p, mode: 'auto'}));
          }
          void sendHardwareCommands([cmd]);
        }}
        onClearLogs={() => setSerialLogs([])}
        onUpdateMacro={handleUpdateMacro}
        onInjectTestLine={handleIncomingLine}
      />

      {/* Mobile Fixed 5-Tab Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        language={language}
        onSelectTab={setActiveTab}
        onOpenMenu={() => setMobileMenuOpen(true)}
      />
    </div>
  );
}
