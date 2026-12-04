import type {IrrigationState, SensorReadings, TransportKind} from '../types/agrosmart';

// Nordic UART Service (NUS)
export const NORDIC_UART_SERVICE_UUID = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
export const NORDIC_UART_RX_CHAR_UUID = '6e400002-b5a3-f393-e0a9-e50e24dcca9e'; // Write
export const NORDIC_UART_TX_CHAR_UUID = '6e400003-b5a3-f393-e0a9-e50e24dcca9e'; // Notify

// ESP32 Custom BLE Service
export const ESP32_CUSTOM_SERVICE_UUID = '4fafc201-1fb5-459e-8fcc-c5c9c331914b';
// Standard HM-10 BLE UART Service fallback
export const HM10_SERVICE_UUID = '0000ffe0-0000-1000-8000-00805f9b34fb';

export interface ParsedSerialTelemetry {
  sensorPatch: Partial<SensorReadings>;
  irrigationPatch: Partial<IrrigationState>;
  matched: boolean;
}

export function sunlightPercentToLux(pct: number): number {
  const clamped = Math.max(0, Math.min(100, pct));
  return Math.round((clamped / 100) * 50000);
}

/**
 * Parses incoming Bluetooth/Serial lines in three formats:
 * 1) JSON telemetry: {"moisture":45,"temp":28.5,"humidity":62,"lux":28500,"ph":6.4,"pump":1,"mode":1}
 * 2) Comma-separated packets: "45,28.5,62.0,74,1,1,40,5.00"
 *    Order: moisture%, tempC, humidity%, sunlight%, pump(0/1), mode(1=AUTO/0=MANUAL), threshold%, soilPh_or_reservoir
 * 3) Labeled lines from Serial Bluetooth Terminal:
 *    - "Soil Moisture : 45 %"
 *    - "Temperature : 28.5 C"
 *    - "Humidity : 62.0 %"
 *    - "Sunlight (LDR): 74 %"
 *    - "Water Pump : ON" / "OFF"
 *    - "Mode : AUTO" / "MANUAL"
 */
export function parseSerialLine(rawLine: string): ParsedSerialTelemetry {
  const line = rawLine.trim();
  const sensorPatch: Partial<SensorReadings> = {};
  const irrigationPatch: Partial<IrrigationState> = {};
  let matched = false;

  if (!line) {
    return {sensorPatch, irrigationPatch, matched: false};
  }

  // 1. JSON format
  if (line.startsWith('{') && line.endsWith('}')) {
    try {
      const obj = JSON.parse(line) as Record<string, unknown>;
      if (typeof obj.moisture === 'number' && !Number.isNaN(obj.moisture)) {
        sensorPatch.moisture = Math.max(0, Math.min(100, obj.moisture));
        matched = true;
      }
      const tempVal = typeof obj.temp === 'number' ? obj.temp : obj.temperature;
      if (typeof tempVal === 'number' && !Number.isNaN(tempVal)) {
        sensorPatch.temperature = Number(tempVal.toFixed(1));
        matched = true;
      }
      if (typeof obj.humidity === 'number' && !Number.isNaN(obj.humidity)) {
        sensorPatch.humidity = Math.max(0, Math.min(100, obj.humidity));
        matched = true;
      }
      if (typeof obj.lux === 'number' && !Number.isNaN(obj.lux)) {
        sensorPatch.sunlightLux = Math.max(0, Math.round(obj.lux));
        matched = true;
      } else if (typeof obj.sunlight === 'number' && !Number.isNaN(obj.sunlight)) {
        sensorPatch.sunlightLux = sunlightPercentToLux(obj.sunlight);
        matched = true;
      }
      if (typeof obj.ph === 'number' && !Number.isNaN(obj.ph)) {
        sensorPatch.soilPh = Number(obj.ph.toFixed(1));
        matched = true;
      }
      if (typeof obj.ec === 'number' && !Number.isNaN(obj.ec)) {
        sensorPatch.fertilityEc = Number(obj.ec.toFixed(2));
        matched = true;
      }
      if (typeof obj.pump === 'number' || typeof obj.pump === 'boolean') {
        irrigationPatch.pumpActive = Boolean(obj.pump);
        matched = true;
      }
      if (typeof obj.mode === 'number' || typeof obj.mode === 'string') {
        const m = String(obj.mode).toUpperCase();
        irrigationPatch.mode = m === '1' || m === 'AUTO' ? 'auto' : 'manual';
        matched = true;
      }
      if (typeof obj.threshold === 'number' && !Number.isNaN(obj.threshold)) {
        irrigationPatch.autoThreshold = Math.max(15, Math.min(75, Math.round(obj.threshold)));
        matched = true;
      }
      return {sensorPatch, irrigationPatch, matched};
    } catch {
      // Fall through to CSV / text parser
    }
  }

  // 2. Comma-separated packet: e.g. "45,28.5,62.0,74,1,1,40,5.00"
  if (/^-?\d+(\.\d+)?(\s*,\s*-?\d+(\.\d+)?){3,}/.test(line)) {
    const parts = line.split(',').map((part) => Number(part.trim()));
    if (parts.length >= 4 && parts.every((n) => !Number.isNaN(n))) {
      sensorPatch.moisture = Math.max(0, Math.min(100, Math.round(parts[0])));
      sensorPatch.temperature = Number(parts[1].toFixed(1));
      sensorPatch.humidity = Math.max(0, Math.min(100, Math.round(parts[2])));
      // If 4th field <= 100 treat as LDR % and convert to Lux; if > 100 treat as direct Lux
      sensorPatch.sunlightLux =
        parts[3] <= 100 ? sunlightPercentToLux(parts[3]) : Math.round(parts[3]);
      matched = true;

      if (parts.length >= 5) {
        irrigationPatch.pumpActive = parts[4] >= 1;
      }
      if (parts.length >= 6) {
        irrigationPatch.mode = parts[5] >= 1 ? 'auto' : 'manual';
      }
      if (parts.length >= 7) {
        irrigationPatch.autoThreshold = Math.max(15, Math.min(75, Math.round(parts[6])));
      }
      if (parts.length >= 8 && parts[7] > 0) {
        // 8th value can be Soil pH (3.5..9.5) or Reservoir Liters (0..5L -> %) or Voltage
        if (parts[7] >= 3.5 && parts[7] <= 9.5) {
          sensorPatch.soilPh = Number(parts[7].toFixed(1));
        } else if (parts[7] > 9.5 && parts[7] <= 100) {
          irrigationPatch.reservoirLevel = Math.round(parts[7]);
        }
      }
      return {sensorPatch, irrigationPatch, matched};
    }
  }

  // 3. Labeled Serial Bluetooth Terminal lines
  const lower = line.toLowerCase();

  // Soil Moisture : 45 %
  const moistureMatch = line.match(/(?:soil\s*moisture|moisture)\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (moistureMatch) {
    sensorPatch.moisture = Math.max(0, Math.min(100, Math.round(Number(moistureMatch[1]))));
    matched = true;
  }

  // Temperature : 28.5 C
  const tempMatch = line.match(/(?:temp(?:erature)?)\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (tempMatch) {
    sensorPatch.temperature = Number(Number(tempMatch[1]).toFixed(1));
    matched = true;
  }

  // Humidity : 62.0 %
  const humidityMatch = line.match(/(?:air\s*)?humidity\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (humidityMatch) {
    sensorPatch.humidity = Math.max(0, Math.min(100, Math.round(Number(humidityMatch[1]))));
    matched = true;
  }

  // Sunlight (LDR): 74 %  OR Sunlight : 24000 Lux
  const sunMatch = line.match(/(?:sunlight|light|ldr)\s*(?:\([^)]*\))?\s*[:=]\s*(-?\d+(?:\.\d+)?)\s*(%|lux)?/i);
  if (sunMatch) {
    const val = Number(sunMatch[1]);
    const unit = (sunMatch[2] || '').toLowerCase();
    sensorPatch.sunlightLux =
      unit === 'lux' || val > 100 ? Math.round(val) : sunlightPercentToLux(val);
    matched = true;
  }

  // Soil pH : 6.5
  const phMatch = line.match(/(?:soil\s*)?ph\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (phMatch) {
    sensorPatch.soilPh = Number(Number(phMatch[1]).toFixed(1));
    matched = true;
  }

  // Soil EC : 2.1 mS/cm
  const ecMatch = line.match(/(?:soil\s*)?(?:ec|fertility|conductivity)\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (ecMatch) {
    sensorPatch.fertilityEc = Number(Number(ecMatch[1]).toFixed(2));
    matched = true;
  }

  // Water Pump : ON / OFF
  const pumpMatch = line.match(/(?:water\s*)?pump\s*[:=]\s*(on|off|1|0|active|idle)/i);
  if (pumpMatch) {
    const val = pumpMatch[1].toLowerCase();
    irrigationPatch.pumpActive = val === 'on' || val === '1' || val === 'active';
    matched = true;
  }

  // Mode : AUTO / MANUAL
  const modeMatch = line.match(/\bmode\s*[:=]\s*(auto|manual|1|0)/i);
  if (modeMatch) {
    const val = modeMatch[1].toLowerCase();
    irrigationPatch.mode = val === 'auto' || val === '1' ? 'auto' : 'manual';
    matched = true;
  }

  // Threshold : 40 %
  const threshMatch = line.match(/thresh(?:old)?\s*[:=]\s*(-?\d+(?:\.\d+)?)/i);
  if (threshMatch) {
    irrigationPatch.autoThreshold = Math.max(
      15,
      Math.min(75, Math.round(Number(threshMatch[1])))
    );
    matched = true;
  }

  // Fallback compact phrases if line says PUMP ON / PUMP OFF
  if (!matched) {
    if (/\bpump\s+on\b/.test(lower)) {
      irrigationPatch.pumpActive = true;
      matched = true;
    } else if (/\bpump\s+off\b/.test(lower)) {
      irrigationPatch.pumpActive = false;
      matched = true;
    }
  }

  return {sensorPatch, irrigationPatch, matched};
}

// Browser Web Bluetooth & Web Serial minimal typings
interface BLECharacteristic {
  uuid: string;
  properties: {
    write?: boolean;
    writeWithoutResponse?: boolean;
    notify?: boolean;
    indicate?: boolean;
  };
  startNotifications: () => Promise<BLECharacteristic>;
  addEventListener: (type: string, listener: (ev: Event) => void) => void;
  writeValueWithResponse?: (data: BufferSource) => Promise<void>;
  writeValueWithoutResponse?: (data: BufferSource) => Promise<void>;
  writeValue?: (data: BufferSource) => Promise<void>;
  value?: DataView;
}

interface BLEService {
  uuid: string;
  getCharacteristic: (uuid: string) => Promise<BLECharacteristic>;
  getCharacteristics: () => Promise<BLECharacteristic[]>;
}

interface BLEDevice {
  name?: string;
  id: string;
  gatt?: {
    connected: boolean;
    connect: () => Promise<{
      getPrimaryService: (uuid: string) => Promise<BLEService>;
      getPrimaryServices: () => Promise<BLEService[]>;
      disconnect: () => void;
    }>;
    disconnect: () => void;
  };
  addEventListener: (type: string, listener: () => void) => void;
}

interface SerialPortLike {
  open: (options: {baudRate: number}) => Promise<void>;
  close: () => Promise<void>;
  readable: ReadableStream<Uint8Array> | null;
  writable: WritableStream<Uint8Array> | null;
}

export class HardwareSerialBridge {
  private bleDevice: BLEDevice | null = null;
  private bleWriteChar: BLECharacteristic | null = null;
  private serialPort: SerialPortLike | null = null;
  private serialWriter: WritableStreamDefaultWriter<Uint8Array> | null = null;
  private serialReader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  private rxBuffer = '';
  private transport: TransportKind = 'none';
  private decoder = new TextDecoder();
  private encoder = new TextEncoder();

  public onLine: ((line: string) => void) | null = null;
  public onStatus: ((msg: string) => void) | null = null;
  public onDisconnect: (() => void) | null = null;

  public getTransport(): TransportKind {
    return this.transport;
  }

  public isConnected(): boolean {
    return this.transport !== 'none';
  }

  public isBluetoothSupported(): boolean {
    return typeof navigator !== 'undefined' && 'bluetooth' in navigator;
  }

  public isSerialSupported(): boolean {
    return typeof navigator !== 'undefined' && 'serial' in navigator;
  }

  private pushChunk(chunkText: string) {
    this.rxBuffer += chunkText;
    const lines = this.rxBuffer.split(/\r?\n/);
    this.rxBuffer = lines.pop() ?? '';
    for (const l of lines) {
      const trimmed = l.trim();
      if (trimmed) {
        this.onLine?.(trimmed);
      }
    }
  }

  public async connectBluetooth(): Promise<{deviceName: string; transport: TransportKind}> {
    const nav = navigator as unknown as {
      bluetooth?: {
        requestDevice: (opts: {
          acceptAllDevices?: boolean;
          filters?: Array<{services?: string[]; namePrefix?: string}>;
          optionalServices: string[];
        }) => Promise<BLEDevice>;
      };
    };

    if (!nav.bluetooth) {
      throw new Error(
        'Web Bluetooth API is not supported in this browser. Use Chrome/Edge or try USB Serial fallback.'
      );
    }

    const device = await nav.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: [
        NORDIC_UART_SERVICE_UUID,
        ESP32_CUSTOM_SERVICE_UUID,
        HM10_SERVICE_UUID,
      ],
    });

    if (!device.gatt) {
      throw new Error('Selected Bluetooth device does not expose a GATT server.');
    }

    device.addEventListener('gattserverdisconnected', () => {
      this.cleanupState();
      this.onDisconnect?.();
    });

    const server = await device.gatt.connect();
    let writeChar: BLECharacteristic | null = null;
    let notifyChar: BLECharacteristic | null = null;
    let detectedTransport: TransportKind = 'ble-esp32';

    // Try Nordic UART Service first
    try {
      const nus = await server.getPrimaryService(NORDIC_UART_SERVICE_UUID);
      writeChar = await nus.getCharacteristic(NORDIC_UART_RX_CHAR_UUID);
      notifyChar = await nus.getCharacteristic(NORDIC_UART_TX_CHAR_UUID);
      detectedTransport = 'ble-nus';
    } catch {
      // Try ESP32 Custom BLE Service
      try {
        const customSvc = await server.getPrimaryService(ESP32_CUSTOM_SERVICE_UUID);
        const chars = await customSvc.getCharacteristics();
        writeChar =
          chars.find((c) => c.properties.write || c.properties.writeWithoutResponse) ?? null;
        notifyChar =
          chars.find((c) => c.properties.notify || c.properties.indicate) ?? null;
        detectedTransport = 'ble-esp32';
      } catch {
        // Fallback: scan primary services (e.g. HM-10 FFE0)
        const services = await server.getPrimaryServices();
        for (const svc of services) {
          const chars = await svc.getCharacteristics();
          if (!writeChar) {
            writeChar =
              chars.find((c) => c.properties.write || c.properties.writeWithoutResponse) ?? null;
          }
          if (!notifyChar) {
            notifyChar =
              chars.find((c) => c.properties.notify || c.properties.indicate) ?? null;
          }
        }
      }
    }

    if (!writeChar && !notifyChar) {
      device.gatt.disconnect();
      throw new Error(
        'Connected to BLE device, but no Nordic UART or ESP32 custom RX/TX characteristics were found.'
      );
    }

    if (notifyChar) {
      await notifyChar.startNotifications();
      notifyChar.addEventListener('characteristicvaluechanged', (ev: Event) => {
        const target = ev.target as unknown as BLECharacteristic;
        if (target?.value) {
          const decoded = this.decoder.decode(target.value);
          this.pushChunk(decoded);
        }
      });
    }

    this.bleDevice = device;
    this.bleWriteChar = writeChar;
    this.transport = detectedTransport;

    const deviceName = device.name || 'ESP32-AGROSMART-BLE';
    this.onStatus?.(`Connected via ${detectedTransport.toUpperCase()} (${deviceName})`);
    return {deviceName, transport: detectedTransport};
  }

  public async connectUsbSerial(baudRate = 9600): Promise<{deviceName: string; transport: TransportKind}> {
    const nav = navigator as unknown as {
      serial?: {
        requestPort: () => Promise<SerialPortLike>;
      };
    };

    if (!nav.serial) {
      throw new Error(
        'Web Serial API is not supported in this browser. Please use Chrome or Edge on desktop.'
      );
    }

    const port = await nav.serial.requestPort();
    await port.open({baudRate});

    this.serialPort = port;
    this.transport = 'usb-serial';

    if (port.writable) {
      this.serialWriter = port.writable.getWriter();
    }

    if (port.readable) {
      this.serialReader = port.readable.getReader();
      void this.readSerialLoop();
    }

    const deviceName = `USB Serial (${baudRate} baud)`;
    this.onStatus?.(`Connected via ${deviceName}`);
    return {deviceName, transport: 'usb-serial'};
  }

  private async readSerialLoop() {
    try {
      while (this.serialReader) {
        const {value, done} = await this.serialReader.read();
        if (done) break;
        if (value) {
          this.pushChunk(this.decoder.decode(value, {stream: true}));
        }
      }
    } catch {
      // Port disconnected
    } finally {
      if (this.transport === 'usb-serial') {
        await this.disconnect();
        this.onDisconnect?.();
      }
    }
  }

  public async sendCommand(cmd: string): Promise<boolean> {
    const payload = cmd.endsWith('\n') ? cmd : `${cmd}\n`;
    const bytes = this.encoder.encode(payload);

    if (this.transport === 'usb-serial' && this.serialWriter) {
      await this.serialWriter.write(bytes);
      return true;
    }

    if (
      (this.transport === 'ble-nus' || this.transport === 'ble-esp32') &&
      this.bleWriteChar
    ) {
      // Chunk into 20-byte MTU slices for maximum BLE compatibility
      for (let i = 0; i < bytes.length; i += 20) {
        const slice = bytes.slice(i, i + 20);
        if (this.bleWriteChar.writeValueWithoutResponse) {
          await this.bleWriteChar.writeValueWithoutResponse(slice);
        } else if (this.bleWriteChar.writeValueWithResponse) {
          await this.bleWriteChar.writeValueWithResponse(slice);
        } else if (this.bleWriteChar.writeValue) {
          await this.bleWriteChar.writeValue(slice);
        }
      }
      return true;
    }

    return false;
  }

  private cleanupState() {
    this.bleDevice = null;
    this.bleWriteChar = null;
    this.serialPort = null;
    this.serialWriter = null;
    this.serialReader = null;
    this.rxBuffer = '';
    this.transport = 'none';
  }

  public async disconnect() {
    try {
      if (this.bleDevice?.gatt?.connected) {
        this.bleDevice.gatt.disconnect();
      }
    } catch {
      // ignore
    }

    try {
      if (this.serialReader) {
        await this.serialReader.cancel();
        this.serialReader.releaseLock();
      }
    } catch {
      // ignore
    }

    try {
      if (this.serialWriter) {
        this.serialWriter.releaseLock();
      }
    } catch {
      // ignore
    }

    try {
      if (this.serialPort) {
        await this.serialPort.close();
      }
    } catch {
      // ignore
    }

    this.cleanupState();
  }
}
