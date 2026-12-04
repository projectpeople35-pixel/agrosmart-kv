import type {TroubleshootCase} from '../types/agrosmart';

export interface LearnCard {
  id: string;
  chapter: string;
  title: string;
  summary: string;
  scienceFact: string;
  image: string;
}

export const LEARN_CARDS: LearnCard[] = [
  {
    id: 'survival',
    chapter: '01. Plant Biology',
    title: 'What Plants Need to Survive',
    summary:
      'Every living plant balances five core inputs: Water (H2O), Carbon Dioxide (CO2), Sunlight energy, Soil Minerals (NPK), and suitable Air Temperature.',
    scienceFact:
      'NCERT Class 9 & 10 Link: Autotrophs convert inorganic CO2 and H2O into glucose (C6H12O6) inside chlorophyll-rich mesophyll cells.',
    image: '/src/assets/images/learn_plant_survival_1796353741473.jpg',
  },
  {
    id: 'sunlight',
    chapter: '02. Photosynthesis',
    title: 'Why Sunlight is Important',
    summary:
      'Chlorophyll captures blue and red light wavelengths measured in Lux. Too little light causes weak pale stems; scorching Lux bleaches leaf tissues.',
    scienceFact:
      'BH1750 digital lux sensors quantify photon intensity accurately so indoor and outdoor plants sit inside their ideal photosynthetic band.',
    image: '/src/assets/images/learn_sunlight_photosynthesis_1796353741217.jpg',
  },
  {
    id: 'water',
    chapter: '03. Xylem Transport',
    title: 'Why Water is Important',
    summary:
      'Root hairs absorb soil water by osmosis. Water climbs xylem vessels to keep cells turgid, dissolve minerals, and cool leaves via transpiration.',
    scienceFact:
      'Overwatering fills air pockets in soil, suffocating roots and causing yellow mushy leaves even though water is present.',
    image: '/src/assets/images/learn_water_xylem_1796353743210.jpg',
  },
  {
    id: 'soil',
    chapter: '04. Soil Chemistry',
    title: 'Soil Fertility & pH Explained',
    summary:
      'Soil pH (0–14) controls whether roots can chemically unlock Nitrogen (leaf growth), Phosphorus (roots & flowers), and Potassium (immunity & fruit).',
    scienceFact:
      'Most garden plants absorb nutrients best at pH 6.0–7.0. Electrical Conductivity (EC in mS/cm) estimates dissolved fertilizer salts.',
    image: '/src/assets/images/learn_soil_ph_npk_1796353742955.jpg',
  },
  {
    id: 'climate',
    chapter: '05. Microclimate',
    title: 'Temperature & Humidity',
    summary:
      'Stomata open and close based on air humidity and temperature. Extreme heat dries leaves fast, while cold damp air invites fungal mildew.',
    scienceFact:
      'DHT11/DHT22 sensors track both °C temperature and % Relative Humidity simultaneously to warn before heat stress begins.',
    image: '/src/assets/images/learn_temp_humidity_1796353742989.jpg',
  },
  {
    id: 'smart-farming',
    chapter: '06. Sustainable Future',
    title: 'How Smart Farming Helps Society',
    summary:
      'Automated drip irrigation guided by soil probes saves up to 55% freshwater compared to manual hose watering while boosting crop yield.',
    scienceFact:
      'Arduino UNO reads analog & digital probes and passes packets to an ESP32 Wi-Fi gateway for real-time student and farmer monitoring.',
    image: '/src/assets/images/learn_smart_farming_1796353743908.jpg',
  },
];

export interface ScienceQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SCIENCE_QUIZ: ScienceQuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which vascular tissue transports water and dissolved minerals upward from roots to leaves?',
    options: ['Phloem', 'Xylem', 'Epidermis', 'Stomata'],
    correctIndex: 1,
    explanation: 'Xylem vessels carry water and mineral ions upward from root hairs to leaves via transpiration pull.',
  },
  {
    id: 'q2',
    question: 'At which soil pH range can Tomato plants absorb NPK nutrients most efficiently?',
    options: ['pH 3.0 – 4.0', 'pH 6.0 – 6.8', 'pH 8.5 – 9.5', 'pH 10.0 – 11.0'],
    correctIndex: 1,
    explanation: 'Slightly acidic soil between pH 6.0 and 6.8 unlocks Nitrogen, Phosphorus, and Potassium without locking trace minerals.',
  },
  {
    id: 'q3',
    question: 'Why do we prefer a Capacitive Soil Moisture Sensor over a resistive probe in AGROSMART?',
    options: [
      'It measures soil temperature instead of water',
      'It resists corrosion because no exposed metal traces touch wet soil',
      'It requires 220V AC power directly',
      'It turns soil alkaline automatically',
    ],
    correctIndex: 1,
    explanation: 'Capacitive probes are sealed with protective coating so electrolysis does not corrode copper pads in damp soil.',
  },
  {
    id: 'q4',
    question: 'Which primary macronutrient (N-P-K) is mainly responsible for lush green leaf and stem growth?',
    options: ['Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)', 'Calcium (Ca)'],
    correctIndex: 0,
    explanation: 'Nitrogen is a core building block of chlorophyll and amino acids needed for green leafy growth.',
  },
  {
    id: 'q5',
    question: 'What happens when indoor Money Plant soil stays above 85% moisture for several days?',
    options: [
      'Roots absorb extra oxygen',
      'Air pockets collapse, causing root suffocation and yellow mushy leaves',
      'Photosynthesis speed doubles',
      'Soil pH automatically jumps to 14',
    ],
    correctIndex: 1,
    explanation: 'Waterlogged soil starves root cells of oxygen, triggering root rot and yellowing lower leaves.',
  },
];

export interface WiringRow {
  module: string;
  signalType: string;
  arduinoPin: string;
  esp32Pin: string;
  power: string;
  notes: string;
}

export const HARDWARE_WIRING: WiringRow[] = [
  {
    module: 'Capacitive Soil Moisture Sensor v1.2',
    signalType: 'Analog Voltage (AO)',
    arduinoPin: 'A0 (ADC 0–1023)',
    esp32Pin: 'GPIO 34 (ADC1_CH6)',
    power: '3.3V / 5V + GND',
    notes: 'Calibrate Dry_Air (~620) and Water (~260) values for accurate 0–100% scale.',
  },
  {
    module: 'DHT11 / DHT22 Temp & Humidity',
    signalType: 'Single-Wire Digital',
    arduinoPin: 'D2 (with 10kΩ pull-up)',
    esp32Pin: 'GPIO 4',
    power: '3.3V – 5V + GND',
    notes: 'Reads ambient temperature (°C) and relative air humidity (%) every 2 seconds.',
  },
  {
    module: 'BH1750 Lux / LDR Light Sensor',
    signalType: 'I2C Bus / Analog',
    arduinoPin: 'SDA: A4, SCL: A5 (or A1)',
    esp32Pin: 'SDA: GPIO 21, SCL: GPIO 22',
    power: '3.3V + GND',
    notes: 'BH1750 outputs direct Lux; LDR fallback maps 0–1023 ADC to 0–60,000 Lux.',
  },
  {
    module: 'Soil pH Probe Module (BNC)',
    signalType: 'Analog Voltage (Po)',
    arduinoPin: 'A2',
    esp32Pin: 'GPIO 35 (ADC1_CH7)',
    power: '5V + GND',
    notes: 'Rinse probe with distilled water between soil readings; calibrate pH 4.0 & 7.0.',
  },
  {
    module: 'Soil EC / NPK Sensor (RS485)',
    signalType: 'UART / RS485 Modbus',
    arduinoPin: 'D10 (RX), D11 (TX)',
    esp32Pin: 'GPIO 16 (RX2), GPIO 17 (TX2)',
    power: '5V / 12V + GND',
    notes: 'Measures soil Electrical Conductivity (mS/cm) and Nitrogen/Phosphorus/Potassium ppm.',
  },
  {
    module: 'Serial Bridge & Common Ground',
    signalType: 'UART TX/RX + GND',
    arduinoPin: 'TX (D1) → Divider, GND',
    esp32Pin: 'RX2 (GPIO 16), Common GND',
    power: 'Common Ground Tie',
    notes: 'Use a 1kΩ / 2kΩ voltage divider from Arduino 5V TX to ESP32 3.3V RX2 pin.',
  },
];

export const ARDUINO_UNO_CODE = `// AGROSMART V2.5 — 1. ARDUINO UNO SENSOR NODE (C++)
// PM SHRI Kendriya Vidyalaya Ambernath - Shift 1
#include <DHT.h>
#include <Wire.h>
#include <BH1750.h>

#define DHTPIN 2
#define DHTTYPE DHT22
#define SOIL_PIN A0
#define PH_PIN A2
#define RELAY_PUMP_PIN 7

DHT dht(DHTPIN, DHTTYPE);
BH1750 lightMeter;

const int AIR_VAL = 620;
const int WATER_VAL = 260;

void setup() {
  Serial.begin(9600);
  Wire.begin();
  dht.begin();
  lightMeter.begin();
  pinMode(RELAY_PUMP_PIN, OUTPUT);
  digitalWrite(RELAY_PUMP_PIN, HIGH); // Relay OFF (Active LOW)
}

void loop() {
  int rawSoil = analogRead(SOIL_PIN);
  int moisturePct = constrain(map(rawSoil, AIR_VAL, WATER_VAL, 0, 100), 0, 100);

  float tempC = dht.readTemperature();
  float humidity = dht.readHumidity();
  float lux = lightMeter.readLightLevel();

  float phVoltage = analogRead(PH_PIN) * (5.0 / 1023.0);
  float soilPh = 7.0 + ((2.5 - phVoltage) / 0.18);

  // Auto-pump safety check if moisture < 35%
  if (moisturePct < 35) {
    digitalWrite(RELAY_PUMP_PIN, LOW);
  } else if (moisturePct > 55) {
    digitalWrite(RELAY_PUMP_PIN, HIGH);
  }

  // Send JSON telemetry packet to ESP32 Serial Bridge
  Serial.print("{\\"moisture\\":"); Serial.print(moisturePct);
  Serial.print(",\\"temp\\":"); Serial.print(tempC, 1);
  Serial.print(",\\"humidity\\":"); Serial.print(humidity, 1);
  Serial.print(",\\"lux\\":"); Serial.print(lux, 0);
  Serial.print(",\\"ph\\":"); Serial.print(soilPh, 2);
  Serial.println("}");

  delay(2000);
}`;

export const ESP32_GATEWAY_CODE = `// AGROSMART V2.5 — 2. ESP32 WI-FI GATEWAY FIRMWARE (C++)
// Receives Arduino JSON via UART2 & Serves AGROSMART Web App
#include <WiFi.h>
#include <WebServer.h>

const char* WIFI_SSID = "KV_AMBERNATH_AGROSMART";
const char* WIFI_PASS = "agrosmart2026";

WebServer server(80);
String latestTelemetry = "{\\"moisture\\":64,\\"temp\\":24.8,\\"humidity\\":60,\\"lux\\":28500,\\"ph\\":6.4}";

void handleTelemetry() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", latestTelemetry);
}

void setup() {
  Serial.begin(115200);
  Serial2.begin(9600, SERIAL_8N1, 16, 17); // RX2=16, TX2=17

  WiFi.begin(WIFI_SSID, WIFI_PASS);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nESP32 Gateway IP: " + WiFi.localIP().toString());

  server.on("/api/sensors", HTTP_GET, handleTelemetry);
  server.begin();
}

void loop() {
  if (Serial2.available()) {
    String incoming = Serial2.readStringUntil('\\n');
    incoming.trim();
    if (incoming.startsWith("{") && incoming.endsWith("}")) {
      latestTelemetry = incoming;
    }
  }
  server.handleClient();
}`;

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  initials: string;
}

export const STUDENT_TEAM: TeamMember[] = [
  {
    name: 'Ranvijay Tripathi',
    role: 'Team Lead & IoT System Architect',
    focus: 'ESP32 / Arduino UNO firmware, requirement detection engine, and dashboard architecture.',
    initials: 'RT',
  },
  {
    name: 'Ayush Gautam',
    role: 'Hardware & Sensor Integration Lead',
    focus: 'Capacitive soil probes, DHT22, BH1750 lux calibration, and relay irrigation pump wiring.',
    initials: 'AG',
  },
  {
    name: 'Sushanth',
    role: 'Botanical Data & UI Experience',
    focus: 'Plant species profile thresholds, soil pH research, and bilingual student guidance.',
    initials: 'SU',
  },
  {
    name: 'Rishabh',
    role: 'Testing & Calibration Engineer',
    focus: 'Field trials on school garden Tomato, Tulsi, and Rose beds plus sensor accuracy logs.',
    initials: 'RI',
  },
  {
    name: 'Jagrav',
    role: 'Science Documentation & Outreach',
    focus: '9th-grade NCERT botanical explanations, troubleshooting workflows, and green mission.',
    initials: 'JA',
  },
];

export const GUIDANCE_MENTORS = [
  {
    name: 'Shri Mukesh Kumar Singh Sir',
    title: 'Principal, PM SHRI Kendriya Vidyalaya Ambernath - Shift 1',
    tribute:
      'Visionary leadership and constant encouragement to build practical, sustainable science innovations for society.',
  },
  {
    name: 'Avita Mam',
    title: 'Project Mentor & Science Educator',
    tribute:
      'Guided biological accuracy, plant transpiration principles, and experimental verification across plant varieties.',
  },
  {
    name: 'Kanaklata Mam',
    title: 'Faculty Advisor',
    tribute:
      'Supported structured scientific documentation, presentation clarity, and student teamwork discipline.',
  },
  {
    name: 'Kshama Mam',
    title: 'Technical & Curriculum Guide',
    tribute:
      'Mentored sensor data interpretation, pH chemistry concepts, and real-world agricultural problem solving.',
  },
];

export const GREEN_MISSION_CARDS = [
  {
    title: 'Precision Water Conservation',
    desc: 'Automated threshold irrigation stops overwatering and cuts freshwater waste in home and school gardens by up to 55%.',
  },
  {
    title: 'Species-Specific Care',
    desc: 'Instead of guessing, every plant—from desert Aloe Vera to thirsty Mint—gets custom moisture, Lux, and pH ranges.',
  },
  {
    title: 'Accessible Open Hardware',
    desc: 'Built using affordable Arduino UNO and ESP32 microcontrollers that students anywhere can wire and program.',
  },
  {
    title: 'Bilingual Agricultural Literacy',
    desc: 'Supports both English and Hindi with voice interaction so families and local growers can read diagnostics easily.',
  },
  {
    title: 'Early Stress Prevention',
    desc: 'Detects low moisture, nutrient lockup, or heat spikes days before leaves wilt or drop permanently.',
  },
  {
    title: 'School-to-Community Impact',
    desc: 'Created at PM SHRI Kendriya Vidyalaya Ambernath - Shift 1 to inspire hands-on STEM ecological stewardship.',
  },
];

export const TROUBLESHOOTER_CASES: TroubleshootCase[] = [
  {
    id: 'yellow-mushy',
    symptom: 'Yellow Mushy Leaves',
    badge: 'Overwatering / Root Hypoxia',
    likelyCause:
      'Excess water fills soil pore spaces, suffocating roots and triggering early fungal root rot.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Immediate Drainage Check',
        action: 'Stop watering immediately. Empty saucer tray and verify pot drainage holes are unblocked.',
      },
      {
        phase: 'Phase 2',
        title: 'Root & Soil Aeration',
        action: 'Gently loosen top 3 cm of wet soil with a stick; trim soft black roots if repotting.',
      },
      {
        phase: 'Phase 3',
        title: 'Bright Airflow Recovery',
        action: 'Move plant to bright indirect light with good air circulation until moisture drops into target range.',
      },
      {
        phase: 'Phase 4',
        title: 'Sensor Lock Prevention',
        action: 'Set AGROSMART Auto-Pump threshold 5% lower and resume light watering only when sensor reads LOW.',
      },
    ],
  },
  {
    id: 'crispy-edges',
    symptom: 'Crispy Brown Leaf Edges',
    badge: 'Underwatering / Heat Scorch',
    likelyCause:
      'Low soil moisture, scorching Lux intensity, or dry hot air pulls water out faster than roots can supply.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Deep Root Soak',
        action: 'Water slowly at the soil base until excess drains out evenly; avoid cold shock on hot afternoons.',
      },
      {
        phase: 'Phase 2',
        title: 'Sunlight Shielding',
        action: 'Check BH1750 Lux reading—if HIGH, shift pot out of harsh 12 PM–3 PM glare or add 30% shade net.',
      },
      {
        phase: 'Phase 3',
        title: 'Humidity & Mulching',
        action: 'Add dry leaf or cocopeat mulch on soil surface to slow evaporation and raise local air humidity.',
      },
      {
        phase: 'Phase 4',
        title: 'Clean Pruning',
        action: 'Trim fully dried brown tips with clean scissors so the plant directs energy to fresh shoots.',
      },
    ],
  },
  {
    id: 'white-powder',
    symptom: 'White Powdery Coating',
    badge: 'Powdery Mildew Fungus',
    likelyCause:
      'High stagnant humidity (>75%), crowded foliage, and damp leaves in low airflow encourage fungal spores.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Isolate & Prune',
        action: 'Separate affected pot and prune heavily coated leaves (dispose in bin, never compost).',
      },
      {
        phase: 'Phase 2',
        title: 'Organic Neem Treatment',
        action: 'Spray diluted cold-pressed Neem oil (5 ml + 2 drops mild soap in 1L water) at dusk.',
      },
      {
        phase: 'Phase 3',
        title: 'Sunlight & Airflow Boost',
        action: 'Increase morning sun exposure and spacing between pots to drop surface leaf dampness.',
      },
      {
        phase: 'Phase 4',
        title: 'Root-Only Watering',
        action: 'Water strictly at soil level in morning hours so leaves stay dry before nightfall.',
      },
    ],
  },
  {
    id: 'pale-stunted',
    symptom: 'Pale Leaves & Stunted Growth',
    badge: 'Nutrient Lockup / pH Imbalance',
    likelyCause:
      'Soil pH outside 6.0–7.0 locks Nitrogen and Iron even if fertilizer exists, or EC fertility is depleted.',
    phases: [
      {
        phase: 'Phase 1',
        title: 'Verify Soil pH Probe',
        action: 'Inspect AGROSMART pH meter. Below 5.5 needs agricultural lime/wood ash; above 7.5 needs compost.',
      },
      {
        phase: 'Phase 2',
        title: 'Balanced Organic Feed',
        action: 'Top-dress with 2 handfuls of mature vermicompost or diluted seaweed/NPK liquid feed.',
      },
      {
        phase: 'Phase 3',
        title: 'Light Check',
        action: 'Confirm plant receives its required Lux hours—pale stretched stems often signal insufficient sun.',
      },
      {
        phase: 'Phase 4',
        title: '7-Day Recovery Audit',
        action: 'Track EC fertility (1.2–2.5 mS/cm) and new leaf greenness in Plant Health Report.',
      },
    ],
  },
];
