export type Language = 'en' | 'hi';

export type NavTab =
  | 'dashboard'
  | 'plants'
  | 'detector'
  | 'irrigation'
  | 'sensors'
  | 'report'
  | 'assistant'
  | 'learn'
  | 'about';

export type PlantCategory =
  | 'Vegetable'
  | 'Herb'
  | 'Flowering'
  | 'Indoor Foliage'
  | 'Medicinal'
  | 'Succulent';

export type SunlightCategory =
  | 'Full Sun (6-8+ hrs)'
  | 'Partial Sun (4-6 hrs)'
  | 'Bright Indirect Light'
  | 'Low to Medium Light';

export type MetricStatus = 'OPTIMAL' | 'LOW' | 'HIGH';

export type ConnectionMode = 'demo' | 'live' | 'bluetooth';

export type TransportKind = 'none' | 'ble-nus' | 'ble-esp32' | 'usb-serial';

export interface SerialLogEntry {
  id: string;
  timestamp: string;
  direction: 'rx' | 'tx' | 'sys';
  text: string;
}

export interface MacroButton {
  id: string;
  label: string;
  command: string;
  action?: 'clear';
}

export interface Range {
  min: number;
  max: number;
}

export interface PlantProfile {
  id: string;
  name: string;
  hindiName?: string;
  icon: string;
  scientificName: string;
  category: PlantCategory;
  sunlightCategory: SunlightCategory;
  moisture: Range; // %
  sunlightLux: Range; // Lux
  temperature: Range; // °C
  humidity: Range; // %
  soilPh: Range; // pH
  fertilityEc: Range; // mS/cm
  npkRatio: string;
  description: string;
  wateringGuide: string;
  sunlightGuide: string;
  soilGuide: string;
  isCustom?: boolean;
}

export interface SensorReadings {
  moisture: number; // %
  sunlightLux: number; // Lux
  temperature: number; // °C
  humidity: number; // %
  soilPh: number; // pH
  fertilityEc: number; // mS/cm
  nitrogen: number; // ppm
  phosphorus: number; // ppm
  potassium: number; // ppm
}

export interface MetricEvaluation {
  key: keyof Pick<
    SensorReadings,
    'moisture' | 'sunlightLux' | 'temperature' | 'humidity' | 'soilPh' | 'fertilityEc'
  >;
  label: string;
  sensorModel: string;
  value: number;
  displayValue: string;
  secondaryValue?: string;
  unit: string;
  targetText: string;
  status: MetricStatus;
  score: number; // 0-100
  advice: string;
}

export interface IrrigationState {
  reservoirLevel: number; // %
  mode: 'auto' | 'manual';
  pumpActive: boolean;
  autoThreshold: number; // %
  lastWatered: string;
  flowRateMlMin: number;
}

export interface TelemetryPoint {
  label: string;
  moisture: number;
  temperature: number;
  sunlightPct: number;
  humidity: number;
  healthScore: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface TroubleshootCase {
  id: string;
  symptom: string;
  badge: string;
  likelyCause: string;
  phases: {
    phase: string;
    title: string;
    action: string;
  }[];
}
