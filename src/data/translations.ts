import type {Language, NavTab} from '../types/agrosmart';

export const UI_COPY: Record<
  Language,
  {
    subtitle: string;
    demoBanner: string;
    liveBanner: string;
    bluetoothBanner: string;
    switchToLive: string;
    switchToDemo: string;
    connectBluetooth: string;
    disconnectBluetooth: string;
    bluetoothConnectedLabel: string;
    monitoringLabel: string;
    demoModePill: string;
    liveModePill: string;
    bluetoothModePill: string;
    hardwareWiring: string;
    installPwa: string;
    darkLabel: string;
    lightLabel: string;
    mainNavigation: string;
    plantHealth: string;
    footerBadge: string;
    heroKicker: string;
    heroTitle: string;
    heroDesc: string;
    checkDetectorBtn: string;
    waterSupplyBtn: string;
    changePlantBtn: string;
    healthScoreLabel: string;
    healthWord: string;
    liveMetricsTitle: string;
    targetPrefix: string;
    dailyCareTitle: string;
    wateringGuide: string;
    sunlightGuide: string;
    soilFeeding: string;
    mcuStatusTitle: string;
    activeSource: string;
    hardwareId: string;
    connectionIntegrity: string;
    currentSensorRule: string;
    pinoutGuide: string;
    navItems: Record<NavTab, {title: string; subtitle: string; badge?: string}>;
  }
> = {
  en: {
    subtitle: 'Smart Plant Requirement Detection System',
    demoBanner: 'DEMO MODE: Displaying simulated sensor readings for educational demonstration.',
    liveBanner: 'LIVE ESP32 MODE: Receiving real-time telemetry packets from ESP32 Wi-Fi Gateway.',
    bluetoothBanner: 'LIVE BLUETOOTH CONNECTED:',
    switchToLive: 'Connect Bluetooth / Live ESP32 →',
    switchToDemo: 'Return to Demo Simulation →',
    connectBluetooth: 'Connect Bluetooth',
    disconnectBluetooth: 'Disconnect',
    bluetoothConnectedLabel: 'LIVE BLUETOOTH CONNECTED',
    monitoringLabel: 'MONITORING:',
    demoModePill: 'Demo Mode',
    liveModePill: 'Live ESP32',
    bluetoothModePill: 'Bluetooth Live',
    hardwareWiring: 'Hardware Wiring',
    installPwa: 'Install PWA',
    darkLabel: 'Dark',
    lightLabel: 'Light',
    mainNavigation: 'MAIN NAVIGATION',
    plantHealth: 'Plant Health',
    footerBadge: 'AGROSMART Initiative — Smart Care for Every Plant • By Ranvijay, Ayush & Sushanth',
    heroKicker: 'Smart Gardening Assistant',
    heroTitle: 'Welcome to AGROSMART',
    heroDesc:
      'Real-time plant requirement detection comparing live soil moisture, sunlight, temperature, humidity, soil pH, and NPK fertility against botanical thresholds.',
    checkDetectorBtn: 'Check Requirement Detector →',
    waterSupplyBtn: 'Water Supply & Pump',
    changePlantBtn: 'Change Plant',
    healthScoreLabel: 'HEALTH SCORE',
    healthWord: 'Health',
    liveMetricsTitle: 'Live Environmental Metrics',
    targetPrefix: 'Target',
    dailyCareTitle: 'Daily Care Recommendations for',
    wateringGuide: 'Watering Guide',
    sunlightGuide: 'Sunlight Guide',
    soilFeeding: 'Soil & Feeding',
    mcuStatusTitle: 'Microcontroller Connection Status',
    activeSource: 'Active Source',
    hardwareId: 'Hardware ID',
    connectionIntegrity: 'Connection Integrity',
    currentSensorRule: 'Current Sensor Rule',
    pinoutGuide: 'Pinout Guide',
    navItems: {
      dashboard: {title: 'Home Dashboard', subtitle: 'Overview & Vital Signs'},
      plants: {title: 'Select Your Plant', subtitle: '10+ Plant Profiles'},
      detector: {
        title: 'Requirement Detector',
        subtitle: 'Smart Low/Normal/High',
        badge: 'CORE',
      },
      irrigation: {
        title: 'Water Supply & Irrigation',
        subtitle: 'Reservoir & Smart Pump',
        badge: 'NEW',
      },
      sensors: {title: 'Sensor Monitoring', subtitle: 'Bluetooth, ESP32 & UNO'},
      report: {title: 'Plant Health Report', subtitle: 'Score & 24h/7d Charts'},
      assistant: {title: 'Plant Care Assistant', subtitle: 'Q&A for Yellow Leaves & More'},
      learn: {title: 'Learn to Grow', subtitle: '9th Grade Science & Quiz'},
      about: {title: 'About Our Project', subtitle: 'Our Green Mission & Team'},
    },
  },
  hi: {
    subtitle: 'स्मार्ट पौधा आवश्यकता पहचान प्रणाली',
    demoBanner: 'डेमो मोड: शैक्षिक प्रदर्शन के लिए सिम्युलेटेड सेंसर रीडिंग दिखाई जा रही हैं।',
    liveBanner: 'लाइव ESP32 मोड: ESP32 वाई-फाई गेटवे से रीयल-टाइम सेंसर डेटा प्राप्त हो रहा है।',
    bluetoothBanner: 'लाइव ब्लूटूथ कनेक्टेड:',
    switchToLive: 'ब्लूटूथ / लाइव ESP32 कनेक्ट करें →',
    switchToDemo: 'डेमो सिमुलेशन पर लौटें →',
    connectBluetooth: 'ब्लूटूथ कनेक्ट करें',
    disconnectBluetooth: 'डिस्कनेक्ट करें',
    bluetoothConnectedLabel: 'लाइव ब्लूटूथ कनेक्टेड',
    monitoringLabel: 'निगरानी:',
    demoModePill: 'डेमो मोड',
    liveModePill: 'लाइव ESP32',
    bluetoothModePill: 'ब्लूटूथ लाइव',
    hardwareWiring: 'हार्डवेयर वायरिंग',
    installPwa: 'PWA इंस्टॉल करें',
    darkLabel: 'डार्क',
    lightLabel: 'लाइट',
    mainNavigation: 'मुख्य नेविगेशन',
    plantHealth: 'पौधे का स्वास्थ्य',
    footerBadge: 'एग्रोस्मार्ट पहल — हर पौधे की स्मार्ट देखभाल • रणविजय, आयुष और सुशांत द्वारा',
    heroKicker: 'स्मार्ट बागवानी सहायक',
    heroTitle: 'AGROSMART में आपका स्वागत है',
    heroDesc:
      'मिट्टी की नमी, सूर्य के प्रकाश, तापमान, आर्द्रता, मिट्टी के pH और NPK उर्वरता की रीयल-टाइम तुलना करके पौधों की सटीक आवश्यकता पहचानें।',
    checkDetectorBtn: 'आवश्यकता डिटेक्टर देखें →',
    waterSupplyBtn: 'जल आपूर्ति और पंप',
    changePlantBtn: 'पौधा बदलें',
    healthScoreLabel: 'स्वास्थ्य स्कोर',
    healthWord: 'स्वास्थ्य',
    liveMetricsTitle: 'लाइव पर्यावरणीय मेट्रिक्स',
    targetPrefix: 'लक्ष्य',
    dailyCareTitle: 'दैनिक देखभाल सुझाव:',
    wateringGuide: 'सिंचाई मार्गदर्शन',
    sunlightGuide: 'धूप मार्गदर्शन',
    soilFeeding: 'मिट्टी और पोषण',
    mcuStatusTitle: 'माइक्रोकंट्रोलर कनेक्शन स्थिति',
    activeSource: 'सक्रिय स्रोत',
    hardwareId: 'हार्डवेयर आईडी',
    connectionIntegrity: 'कनेक्शन स्थिति',
    currentSensorRule: 'वर्तमान सेंसर नियम',
    pinoutGuide: 'पिनआउट गाइड',
    navItems: {
      dashboard: {title: 'होम डैशबोर्ड', subtitle: 'अवलोकन और मुख्य संकेत'},
      plants: {title: 'अपना पौधा चुनें', subtitle: '10+ पौधों की प्रोफाइल'},
      detector: {
        title: 'आवश्यकता डिटेक्टर',
        subtitle: 'स्मार्ट कम/सामान्य/अधिक',
        badge: 'CORE',
      },
      irrigation: {
        title: 'जल आपूर्ति और सिंचाई',
        subtitle: 'टैंक और स्मार्ट पंप',
        badge: 'NEW',
      },
      sensors: {title: 'सेंसर मॉनिटरिंग', subtitle: 'ब्लूटूथ, ESP32 और UNO'},
      report: {title: 'पौधा स्वास्थ्य रिपोर्ट', subtitle: 'स्कोर और 24घं/7दिन चार्ट'},
      assistant: {title: 'पौधा देखभाल सहायक', subtitle: 'पीली पत्तियाँ और प्रश्नोत्तर'},
      learn: {title: 'उगाना सीखें', subtitle: 'कक्षा 9 विज्ञान और क्विज़'},
      about: {title: 'हमारे प्रोजेक्ट के बारे में', subtitle: 'हरित मिशन और टीम'},
    },
  },
};
