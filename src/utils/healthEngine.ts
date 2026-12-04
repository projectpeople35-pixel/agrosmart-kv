import type {
  Language,
  MetricEvaluation,
  MetricStatus,
  PlantProfile,
  Range,
  SensorReadings,
  TelemetryPoint,
} from '../types/agrosmart';

function evaluateRange(value: number, range: Range): {status: MetricStatus; score: number} {
  if (value >= range.min && value <= range.max) {
    return {status: 'OPTIMAL', score: 100};
  }
  const span = Math.max(range.max - range.min, 1);
  if (value < range.min) {
    const diff = range.min - value;
    const penalty = Math.min(85, Math.round((diff / span) * 65));
    return {status: 'LOW', score: Math.max(15, 100 - penalty)};
  }
  const diff = value - range.max;
  const penalty = Math.min(85, Math.round((diff / span) * 65));
  return {status: 'HIGH', score: Math.max(15, 100 - penalty)};
}

export function evaluatePlantMetrics(
  plant: PlantProfile,
  readings: SensorReadings,
  lang: Language = 'en'
): {
  evaluations: MetricEvaluation[];
  overallScore: number;
  healthLabel: string;
} {
  const mEval = evaluateRange(readings.moisture, plant.moisture);
  const sEval = evaluateRange(readings.sunlightLux, plant.sunlightLux);
  const tEval = evaluateRange(readings.temperature, plant.temperature);
  const hEval = evaluateRange(readings.humidity, plant.humidity);
  const pEval = evaluateRange(readings.soilPh, plant.soilPh);
  const fEval = evaluateRange(readings.fertilityEc, plant.fertilityEc);

  const luxPct = Math.min(100, Math.round((readings.sunlightLux / 50000) * 100));

  const evaluations: MetricEvaluation[] = [
    {
      key: 'moisture',
      label: lang === 'hi' ? 'मिट्टी की नमी' : 'Soil Moisture',
      sensorModel: 'Capacitive Sensor v1.2',
      value: readings.moisture,
      displayValue: `${readings.moisture.toFixed(0)}%`,
      unit: '%',
      targetText: `${plant.moisture.min}–${plant.moisture.max}%`,
      status: mEval.status,
      score: mEval.score,
      advice:
        mEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? `${plant.name} की जड़ों के लिए नमी बिल्कुल सही है।`
            : `Root-zone hydration is balanced for ${plant.name}.`
          : mEval.status === 'LOW'
            ? lang === 'hi'
              ? `मिट्टी सूखी है। स्मार्ट पंप से सिंचाई शुरू करें।`
              : `Soil is drying out. Activate irrigation pump to reach ${plant.moisture.min}%+.`
            : lang === 'hi'
              ? `अधिक नमी! जड़ सड़न रोकने के लिए सिंचाई रोकें।`
              : `Excess moisture detected. Pause watering and verify pot drainage.`,
    },
    {
      key: 'sunlightLux',
      label: lang === 'hi' ? 'सूर्य प्रकाश तीव्रता' : 'Sunlight Intensity',
      sensorModel: 'BH1750 / LDR Light Sensor',
      value: readings.sunlightLux,
      displayValue: `${Math.round(readings.sunlightLux).toLocaleString()} Lux`,
      secondaryValue: `${luxPct}% intensity`,
      unit: 'Lux',
      targetText: `${plant.sunlightLux.min.toLocaleString()}–${plant.sunlightLux.max.toLocaleString()} Lux`,
      status: sEval.status,
      score: sEval.score,
      advice:
        sEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? 'प्रकाश संश्लेषण के लिए धूप की तीव्रता आदर्श है।'
            : 'Photon flux is ideal for active photosynthesis.'
          : sEval.status === 'LOW'
            ? lang === 'hi'
              ? 'पौधे को अधिक उज्ज्वल स्थान पर रखें।'
              : `Move ${plant.name} closer to a brighter window or outdoor sun.`
            : lang === 'hi'
              ? 'तेज़ धूप से पत्तियाँ झुलस सकती हैं, छाया दें।'
              : 'High glare detected. Use afternoon shade net to prevent leaf scorch.',
    },
    {
      key: 'temperature',
      label: lang === 'hi' ? 'आसपास का तापमान' : 'Surrounding Temp',
      sensorModel: 'DHT11 / DHT22 Sensor',
      value: readings.temperature,
      displayValue: `${readings.temperature.toFixed(1)}°C`,
      unit: '°C',
      targetText: `${plant.temperature.min}–${plant.temperature.max}°C`,
      status: tEval.status,
      score: tEval.score,
      advice:
        tEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? 'एंजाइम गतिविधि के लिए तापमान अनुकूल है।'
            : 'Ambient thermal band supports steady enzyme and root growth.'
          : tEval.status === 'LOW'
            ? lang === 'hi'
              ? 'हवा ठंडी है; ठंडे झोंकों से बचाएं।'
              : 'Air is cool. Shield from cold night drafts and water only at midday.'
            : lang === 'hi'
              ? 'तापमान अधिक है; हवा का प्रवाह बढ़ाएं।'
              : 'Heat stress risk. Mist surroundings and provide afternoon airflow.',
    },
    {
      key: 'humidity',
      label: lang === 'hi' ? 'वायु आर्द्रता' : 'Air Humidity',
      sensorModel: 'Relative Humidity (DHT22)',
      value: readings.humidity,
      displayValue: `${readings.humidity.toFixed(0)}%`,
      unit: '%',
      targetText: `${plant.humidity.min}–${plant.humidity.max}%`,
      status: hEval.status,
      score: hEval.score,
      advice:
        hEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? 'वाष्पोत्सर्जन और स्टोमाटा संतुलन उत्तम है।'
            : 'Stomatal transpiration rate is balanced with ambient air moisture.'
          : hEval.status === 'LOW'
            ? lang === 'hi'
              ? 'हवा शुष्क है; पत्तियों के पास हल्का स्प्रे करें।'
              : 'Dry air detected. Use pebble water tray or light misting.'
            : lang === 'hi'
              ? 'उच्च नमी फफूंद का खतरा बढ़ाती है; हवादार रखें।'
              : 'High humidity increases mildew risk. Increase spacing and airflow.',
    },
    {
      key: 'soilPh',
      label: lang === 'hi' ? 'मिट्टी का pH' : 'Soil pH',
      sensorModel: 'Acidity / Alkalinity Probe',
      value: readings.soilPh,
      displayValue: `${readings.soilPh.toFixed(1)} pH`,
      unit: 'pH',
      targetText: `${plant.soilPh.min.toFixed(1)}–${plant.soilPh.max.toFixed(1)} pH`,
      status: pEval.status,
      score: pEval.score,
      advice:
        pEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? 'पोषक तत्वों के अवशोषण के लिए pH सर्वोत्तम है।'
            : 'Soil pH unlocks peak Nitrogen, Phosphorus, and Iron availability.'
          : pEval.status === 'LOW'
            ? lang === 'hi'
              ? 'मिट्टी अम्लीय है; थोड़ी लकड़ी की राख या चूना मिलाएं।'
              : 'Soil is too acidic. Amend lightly with garden lime or wood ash.'
            : lang === 'hi'
              ? 'मिट्टी क्षारीय है; वर्मीकम्पोस्ट या कोकोपीट मिलाएं।'
              : 'Soil is alkaline. Mix in organic compost or coco peat to lower pH.',
    },
    {
      key: 'fertilityEc',
      label: lang === 'hi' ? 'मिट्टी की उर्वरता (EC/NPK)' : 'Soil Fertility',
      sensorModel: 'EC / NPK Conductivity Probe',
      value: readings.fertilityEc,
      displayValue: `${readings.fertilityEc.toFixed(2)} mS/cm`,
      secondaryValue: `N:${readings.nitrogen} · P:${readings.phosphorus} · K:${readings.potassium}`,
      unit: 'mS/cm',
      targetText: `${plant.fertilityEc.min.toFixed(1)}–${plant.fertilityEc.max.toFixed(1)} mS/cm`,
      status: fEval.status,
      score: fEval.score,
      advice:
        fEval.status === 'OPTIMAL'
          ? lang === 'hi'
            ? 'NPK और खनिज चालकता पर्याप्त है।'
            : 'Dissolved mineral salts and NPK nutrients are in ideal balance.'
          : fEval.status === 'LOW'
            ? lang === 'hi'
              ? 'पोषण कम है; जैविक खाद या तरल NPK दें।'
              : 'Low nutrient conductivity. Top-dress with vermicompost or liquid NPK.'
            : lang === 'hi'
              ? 'उर्वरक लवण अधिक हैं; साफ पानी से फ्लश करें।'
              : 'High salt buildup detected. Flush soil gently with plain water.',
    },
  ];

  const overallScore = Math.round(
    evaluations.reduce((acc, item) => acc + item.score, 0) / evaluations.length
  );

  let healthLabel = lang === 'hi' ? 'उत्कृष्ट' : 'Excellent';
  if (overallScore < 55) {
    healthLabel = lang === 'hi' ? 'गंभीर ध्यान दें' : 'Critical';
  } else if (overallScore < 78) {
    healthLabel = lang === 'hi' ? 'ध्यान आवश्यक' : 'Needs Attention';
  } else if (overallScore < 92) {
    healthLabel = lang === 'hi' ? 'अच्छा' : 'Good';
  }

  return {evaluations, overallScore, healthLabel};
}

export function createOptimalReadingsForPlant(plant: PlantProfile): SensorReadings {
  const mid = (r: Range) => Number(((r.min + r.max) / 2).toFixed(2));
  return {
    moisture: Math.round(mid(plant.moisture)),
    sunlightLux: Math.round(mid(plant.sunlightLux)),
    temperature: Number(mid(plant.temperature).toFixed(1)),
    humidity: Math.round(mid(plant.humidity)),
    soilPh: Number(mid(plant.soilPh).toFixed(1)),
    fertilityEc: Number(mid(plant.fertilityEc).toFixed(2)),
    nitrogen: 135,
    phosphorus: 68,
    potassium: 185,
  };
}

export function generateTrendHistory(
  timeframe: '24h' | '7d',
  readings: SensorReadings,
  overallScore: number
): TelemetryPoint[] {
  if (timeframe === '24h') {
    const hours = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', 'Now'];
    const sunCurve = [0, 0, 18, 56, 86, 78, 32, 4, Math.min(100, Math.round((readings.sunlightLux / 50000) * 100))];
    const tempOffset = [-3.5, -4.2, -3.1, -0.8, 2.6, 3.1, 1.0, -1.2, 0];
    const moistOffset = [4, 3, 2, 0, -4, -6, -3, -1, 0];

    return hours.map((label, i) => {
      const moisture = Math.max(5, Math.min(100, Math.round(readings.moisture + moistOffset[i])));
      const temperature = Number((readings.temperature + tempOffset[i]).toFixed(1));
      const humidity = Math.max(15, Math.min(95, Math.round(readings.humidity - tempOffset[i] * 1.5)));
      const scoreDrift = i === hours.length - 1 ? overallScore : Math.max(60, Math.min(100, overallScore - Math.abs(moistOffset[i])));
      return {
        label,
        moisture,
        temperature,
        sunlightPct: sunCurve[i],
        humidity,
        healthScore: scoreDrift,
      };
    });
  }

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
  const mOffsets = [-4, 2, -2, 3, -5, 1, 0];
  const tOffsets = [-1.1, 0.5, -0.4, 1.2, 1.8, -0.6, 0];
  return days.map((label, i) => ({
    label,
    moisture: Math.max(10, Math.min(100, Math.round(readings.moisture + mOffsets[i]))),
    temperature: Number((readings.temperature + tOffsets[i]).toFixed(1)),
    sunlightPct: Math.max(15, Math.min(100, Math.round((readings.sunlightLux / 50000) * 100 + (i % 2 === 0 ? 4 : -5)))),
    humidity: Math.max(20, Math.min(95, Math.round(readings.humidity + (i % 2 === 0 ? -3 : 4)))),
    healthScore: i === days.length - 1 ? overallScore : Math.max(70, Math.min(100, overallScore - Math.abs(mOffsets[i]))),
  }));
}

export function generatePlantCareReply(
  question: string,
  plant: PlantProfile,
  readings: SensorReadings,
  replyLang: Language
): string {
  const q = question.toLowerCase();

  if (replyLang === 'hi') {
    if (/(yellow|पीली|leaf|पत्ती|mushy|गल)/.test(q)) {
      return `${plant.name} में पीली पत्तियाँ अक्सर अधिक पानी या नाइट्रोजन की कमी से होती हैं। आपकी वर्तमान मिट्टी की नमी ${readings.moisture}% है (लक्ष्य: ${plant.moisture.min}–${plant.moisture.max}%)। यदि मिट्टी गीली है तो 2–3 दिन सिंचाई रोकें और पत्तियों को अच्छी रोशनी दें।`;
    }
    if (/(water|पानी|सिंचाई|dry|सूख)/.test(q)) {
      return `${plant.name} के लिए आदर्श मिट्टी नमी ${plant.moisture.min}–${plant.moisture.max}% है। अभी सेंसर ${readings.moisture}% दिखा रहा है। ${plant.wateringGuide}`;
    }
    if (/(sun|धूप|light|रोशनी)/.test(q)) {
      return `${plant.name} को ${plant.sunlightCategory} पसंद है (${plant.sunlightLux.min.toLocaleString()}–${plant.sunlightLux.max.toLocaleString()} Lux)। वर्तमान रीडिंग ${Math.round(readings.sunlightLux).toLocaleString()} Lux है।`;
    }
    if (/(ph|fertil|खाद|npk|soil|मिट्टी)/.test(q)) {
      return `${plant.name} के लिए आदर्श मिट्टी pH ${plant.soilPh.min}–${plant.soilPh.max} और उर्वरता ${plant.fertilityEc.min}–${plant.fertilityEc.max} mS/cm है। अभी pH ${readings.soilPh.toFixed(1)} और EC ${readings.fertilityEc.toFixed(2)} mS/cm है। हर 15 दिन में वर्मीकम्पोस्ट डालें।`;
    }
    return `${plant.name} (${plant.scientificName}) अभी ${readings.moisture}% नमी, ${readings.temperature.toFixed(1)}°C तापमान और ${readings.soilPh.toFixed(1)} pH पर है। ${plant.description}`;
  }

  if (/(yellow|mushy|brown|droop|wilt)/.test(q)) {
    return `For ${plant.name} (${plant.scientificName}), yellowing leaves usually indicate either excess moisture (root suffocation) or low Nitrogen. Your live sensor reads ${readings.moisture}% moisture (ideal: ${plant.moisture.min}–${plant.moisture.max}%) and ${readings.fertilityEc.toFixed(2)} mS/cm fertility. Check drainage holes, pause watering if soil feels soggy, and trim damaged bottom leaves.`;
  }
  if (/(water|irrigat|thirst|dry|often)/.test(q)) {
    return `${plant.name} prefers soil moisture between ${plant.moisture.min}% and ${plant.moisture.max}%. Currently your capacitive probe reads ${readings.moisture}%. Tip: ${plant.wateringGuide}`;
  }
  if (/(sun|light|lux|shade|window)/.test(q)) {
    return `${plant.name} thrives in ${plant.sunlightCategory} (${plant.sunlightLux.min.toLocaleString()}–${plant.sunlightLux.max.toLocaleString()} Lux). Current BH1750 reading is ${Math.round(readings.sunlightLux).toLocaleString()} Lux. ${plant.sunlightGuide}`;
  }
  if (/(ph|npk|fertil|compost|feed|soil)/.test(q)) {
    return `${plant.name} absorbs nutrients best at soil pH ${plant.soilPh.min.toFixed(1)}–${plant.soilPh.max.toFixed(1)} and EC ${plant.fertilityEc.min}–${plant.fertilityEc.max} mS/cm (current: pH ${readings.soilPh.toFixed(1)}, EC ${readings.fertilityEc.toFixed(2)}). ${plant.soilGuide}`;
  }
  if (/(white|powder|fungus|pest|bug|aphid|mildew)/.test(q)) {
    return `White powdery spots or tiny aphids thrive when humidity exceeds ${plant.humidity.max}% (currently ${readings.humidity}%) with low airflow. Remove heavily affected leaves, spray 5 ml cold-pressed Neem oil per liter of water in the evening, and water only at the soil base.`;
  }
  return `Based on live telemetry for ${plant.name}: Moisture is ${readings.moisture}% (target ${plant.moisture.min}–${plant.moisture.max}%), Sunlight is ${Math.round(readings.sunlightLux).toLocaleString()} Lux, Temp is ${readings.temperature.toFixed(1)}°C, and Soil pH is ${readings.soilPh.toFixed(1)}. ${plant.description}`;
}
