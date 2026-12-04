import type {PlantCategory, PlantProfile, SunlightCategory} from '../types/agrosmart';

export const DEFAULT_PLANTS: PlantProfile[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    hindiName: 'टमाटर',
    icon: '🍅',
    scientificName: 'Solanum lycopersicum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 55, max: 75},
    sunlightLux: {min: 20000, max: 45000},
    temperature: {min: 20, max: 29},
    humidity: {min: 50, max: 70},
    soilPh: {min: 6.0, max: 6.8},
    fertilityEc: {min: 1.8, max: 3.0},
    npkRatio: 'N: 140 · P: 65 · K: 220 ppm',
    description:
      'Warm-season fruiting vegetable requiring steady soil moisture, full direct sun, and potassium-rich slightly acidic loam.',
    wateringGuide:
      'Water deeply at the root zone every 1–2 days to maintain 55–75% moisture. Avoid wetting leaves to prevent fungal blight.',
    sunlightGuide:
      'Needs 6–8 hours of bright direct sunlight (20,000–45,000 Lux) daily for strong flowering and fruit set.',
    soilGuide:
      'Keep soil pH between 6.0 and 6.8. Feed with balanced NPK during vegetative growth and boost Potassium once flowers appear.',
  },
  {
    id: 'rose',
    name: 'Rose',
    hindiName: 'गुलाब',
    icon: '🌹',
    scientificName: 'Rosa indica',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 45, max: 65},
    sunlightLux: {min: 18000, max: 42000},
    temperature: {min: 16, max: 28},
    humidity: {min: 45, max: 65},
    soilPh: {min: 6.0, max: 6.5},
    fertilityEc: {min: 1.5, max: 2.4},
    npkRatio: 'N: 110 · P: 85 · K: 160 ppm',
    description:
      'Classic perennial flowering shrub that rewards morning sun, well-draining loamy soil, and phosphorus-rich nutrition.',
    wateringGuide:
      'Water deeply 2–3 times weekly so top 2 inches dry slightly between soakings. Never let roots sit in waterlogged saucers.',
    sunlightGuide:
      'Provide at least 6 hours of direct morning sunlight to stimulate dense bud formation and prevent powdery mildew.',
    soilGuide:
      'Maintain pH 6.0–6.5 with rich vermicompost and bone meal every 3 weeks during blooming cycles.',
  },
  {
    id: 'money-plant',
    name: 'Money Plant',
    hindiName: 'मनी प्लांट',
    icon: '🪴',
    scientificName: 'Epipremnum aureum',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    moisture: {min: 40, max: 60},
    sunlightLux: {min: 2500, max: 10000},
    temperature: {min: 18, max: 30},
    humidity: {min: 50, max: 75},
    soilPh: {min: 6.1, max: 6.8},
    fertilityEc: {min: 0.8, max: 1.6},
    npkRatio: 'N: 95 · P: 40 · K: 100 ppm',
    description:
      'Resilient indoor trailing vine prized for air purification and glossy heart-shaped variegated leaves.',
    wateringGuide:
      'Water when top 2 inches feel dry (40–60% moisture). Overwatering causes soft yellow leaves and root rot.',
    sunlightGuide:
      'Thrives in bright indirect window light (2,500–10,000 Lux). Harsh afternoon sun scorches foliage.',
    soilGuide:
      'Use airy cocopeat-perlite potting mix at pH 6.1–6.8. Mist leaves weekly and apply diluted liquid NPK monthly.',
  },
  {
    id: 'tulsi',
    name: 'Tulsi (Holy Basil)',
    hindiName: 'तुलसी',
    icon: '🌿',
    scientificName: 'Ocimum tenuiflorum',
    category: 'Medicinal',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 45, max: 68},
    sunlightLux: {min: 16000, max: 38000},
    temperature: {min: 20, max: 35},
    humidity: {min: 45, max: 70},
    soilPh: {min: 6.0, max: 7.5},
    fertilityEc: {min: 1.2, max: 2.0},
    npkRatio: 'N: 120 · P: 50 · K: 110 ppm',
    description:
      'Sacred aromatic medicinal herb native to India, rich in essential oils and thriving in warm sunlit courtyards.',
    wateringGuide:
      'Water moderately every morning to keep soil evenly damp (45–68%), ensuring drainage holes stay clear during monsoon.',
    sunlightGuide:
      'Loves 5–7 hours of bright morning and mid-day sun for dense fragrant leaf growth.',
    soilGuide:
      'Well-drained garden loam with cow-dung compost or neem cake; pinch flower spikes (manjari) to encourage bushy leaves.',
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    hindiName: 'एलोवेरा',
    icon: '🌵',
    scientificName: 'Aloe barbadensis miller',
    category: 'Succulent',
    sunlightCategory: 'Bright Indirect Light',
    moisture: {min: 15, max: 35},
    sunlightLux: {min: 10000, max: 28000},
    temperature: {min: 18, max: 34},
    humidity: {min: 25, max: 50},
    soilPh: {min: 6.5, max: 7.8},
    fertilityEc: {min: 0.6, max: 1.2},
    npkRatio: 'N: 50 · P: 45 · K: 80 ppm',
    description:
      'Drought-tolerant medicinal succulent storing soothing gel inside thick serrated leaves; prefers dry intervals.',
    wateringGuide:
      'Soak deeply only when soil moisture drops below 20% (roughly once every 10–14 days). Excess water turns leaves mushy.',
    sunlightGuide:
      'Bright indirect light or gentle morning sun (10,000–28,000 Lux). Intense noon glare turns leaves reddish-brown.',
    soilGuide:
      'Fast-draining sandy cactus mix (50% sand/perlite, 50% garden soil) with neutral to slightly alkaline pH 6.5–7.8.',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    hindiName: 'सूरजमुखी',
    icon: '🌻',
    scientificName: 'Helianthus annuus',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 45, max: 70},
    sunlightLux: {min: 25000, max: 55000},
    temperature: {min: 18, max: 32},
    humidity: {min: 40, max: 65},
    soilPh: {min: 6.0, max: 7.5},
    fertilityEc: {min: 1.4, max: 2.5},
    npkRatio: 'N: 115 · P: 75 · K: 170 ppm',
    description:
      'Heliotropic annual bloomer famous for tracking the sun across the sky and supporting pollinators.',
    wateringGuide:
      'Keep root zone moist (45–70%) especially as flower heads form; deep watering promotes sturdy taproots.',
    sunlightGuide:
      'Requires maximum outdoor full sun (25,000+ Lux, 6–8+ hours) for thick stems and large golden blooms.',
    soilGuide:
      'Deep, fertile, well-drained soil at pH 6.0–7.5 enriched with compost before planting.',
  },
  {
    id: 'marigold',
    name: 'Marigold',
    hindiName: 'गेंदा',
    icon: '🌼',
    scientificName: 'Tagetes erecta',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 40, max: 65},
    sunlightLux: {min: 20000, max: 48000},
    temperature: {min: 16, max: 32},
    humidity: {min: 40, max: 65},
    soilPh: {min: 6.0, max: 7.2},
    fertilityEc: {min: 1.2, max: 2.2},
    npkRatio: 'N: 95 · P: 80 · K: 140 ppm',
    description:
      'Vibrant companion flower that naturally repels soil nematodes and aphids while brightening school gardens.',
    wateringGuide:
      'Water at the base when top soil dries (40–65%). Avoid overhead splashing onto dense petals.',
    sunlightGuide:
      'Full sun (6+ hours daily) keeps stems compact and maximizes bright orange/yellow flower output.',
    soilGuide:
      'Moderately fertile garden soil at pH 6.0–7.2; deadhead spent blooms to trigger continuous flowering.',
  },
  {
    id: 'mint',
    name: 'Mint (Pudina)',
    hindiName: 'पुदीना',
    icon: '🌱',
    scientificName: 'Mentha spicata',
    category: 'Herb',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    moisture: {min: 60, max: 80},
    sunlightLux: {min: 8000, max: 22000},
    temperature: {min: 15, max: 28},
    humidity: {min: 55, max: 80},
    soilPh: {min: 6.0, max: 7.0},
    fertilityEc: {min: 1.3, max: 2.2},
    npkRatio: 'N: 150 · P: 45 · K: 120 ppm',
    description:
      'Fast-spreading culinary herb with refreshing menthol aroma that loves consistent moisture and partial shade.',
    wateringGuide:
      'Maintain consistently moist soil (60–80%) without stagnation; drooping tips signal immediate thirst.',
    sunlightGuide:
      'Prefers morning sun with afternoon shade (8,000–22,000 Lux) to keep leaves tender and aromatic.',
    soilGuide:
      'Nitrogen-rich moist loam at pH 6.0–7.0. Harvest top shoots regularly to stimulate bushy side branching.',
  },
  {
    id: 'spinach',
    name: 'Spinach (Palak)',
    hindiName: 'पालक',
    icon: '🥬',
    scientificName: 'Spinacia oleracea',
    category: 'Vegetable',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    moisture: {min: 55, max: 78},
    sunlightLux: {min: 10000, max: 26000},
    temperature: {min: 12, max: 24},
    humidity: {min: 50, max: 75},
    soilPh: {min: 6.5, max: 7.5},
    fertilityEc: {min: 1.6, max: 2.5},
    npkRatio: 'N: 165 · P: 50 · K: 145 ppm',
    description:
      'Iron-rich leafy green thriving in cool temperatures, nitrogen-rich soil, and steady moisture.',
    wateringGuide:
      'Light, frequent watering to hold moisture at 55–78% so leaves stay crisp and never turn bitter.',
    sunlightGuide:
      '4–6 hours of gentle sunlight; shade cloth helps prevent bolting if temperatures exceed 26°C.',
    soilGuide:
      'Neutral soil (pH 6.5–7.5) boosted with compost or vermicompost for lush dark-green foliage.',
  },
  {
    id: 'chili',
    name: 'Chili Pepper',
    hindiName: 'हरी मिर्च',
    icon: '🌶️',
    scientificName: 'Capsicum annuum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 45, max: 68},
    sunlightLux: {min: 18000, max: 45000},
    temperature: {min: 20, max: 33},
    humidity: {min: 45, max: 70},
    soilPh: {min: 6.0, max: 6.8},
    fertilityEc: {min: 1.6, max: 2.6},
    npkRatio: 'N: 120 · P: 70 · K: 190 ppm',
    description:
      'Warm-climate kitchen staple producing abundant spicy pods under bright sun and moderate watering.',
    wateringGuide:
      'Allow top inch to dry between waterings (45–68%). Slight moisture stress before fruiting enhances pungency.',
    sunlightGuide:
      'Needs 6+ hours of direct sunlight daily; weak light leads to flower drop and leggy stems.',
    soilGuide:
      'Loamy, well-drained soil (pH 6.0–6.8) supplemented with calcium and potassium during flowering.',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus (Gudhal)',
    hindiName: 'गुड़हल',
    icon: '🌺',
    scientificName: 'Hibiscus rosa-sinensis',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    moisture: {min: 50, max: 72},
    sunlightLux: {min: 18000, max: 42000},
    temperature: {min: 18, max: 34},
    humidity: {min: 50, max: 75},
    soilPh: {min: 6.0, max: 6.8},
    fertilityEc: {min: 1.4, max: 2.4},
    npkRatio: 'N: 110 · P: 55 · K: 200 ppm',
    description:
      'Tropical flowering shrub famous for large vibrant blossoms that thrive on potassium and sunny humidity.',
    wateringGuide:
      'Water consistently in warm weather (50–72% moisture) so flower buds do not drop prematurely.',
    sunlightGuide:
      'Full morning to afternoon sun (18,000–42,000 Lux) encourages daily blooming.',
    soilGuide:
      'Slightly acidic organic-rich soil (pH 6.0–6.8) with banana-peel compost or potash feed.',
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    hindiName: 'स्नेक प्लांट',
    icon: '🪴',
    scientificName: 'Dracaena trifasciata',
    category: 'Indoor Foliage',
    sunlightCategory: 'Low to Medium Light',
    moisture: {min: 15, max: 38},
    sunlightLux: {min: 1000, max: 12000},
    temperature: {min: 16, max: 32},
    humidity: {min: 30, max: 55},
    soilPh: {min: 6.0, max: 7.5},
    fertilityEc: {min: 0.6, max: 1.3},
    npkRatio: 'N: 70 · P: 35 · K: 85 ppm',
    description:
      'Virtually indestructible oxygen-releasing indoor plant suited for classrooms, study desks, and low-light corners.',
    wateringGuide:
      'Water sparingly every 10–15 days (15–38% moisture). Let soil dry completely before re-watering.',
    sunlightGuide:
      'Adapts from low indoor light (1,000 Lux) to bright indirect light without complaint.',
    soilGuide:
      'Porous sandy potting mix in terracotta pots; avoid cold drafts and over-fertilizing.',
  },
];

export interface AutoFillResult {
  icon: string;
  scientificName: string;
  category: PlantCategory;
  sunlightCategory: SunlightCategory;
  tempMin: number;
  tempMax: number;
  moistureMin: number;
  moistureMax: number;
  phMin: number;
  phMax: number;
  description: string;
  matchedExact: boolean;
}

interface BotanicalRecord extends Omit<AutoFillResult, 'matchedExact'> {
  aliases: string[];
}

const BOTANICAL_AUTOFILL_DB: BotanicalRecord[] = [
  {
    aliases: ['mango', 'aam'],
    icon: '🥭',
    scientificName: 'Mangifera indica',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 24,
    tempMax: 36,
    moistureMin: 40,
    moistureMax: 65,
    phMin: 5.5,
    phMax: 7.5,
    description:
      'Tropical fruit tree requiring deep well-drained soil, full sun, and dry pre-flowering rest before fruit set.',
  },
  {
    aliases: ['neem', 'azadirachta'],
    icon: '🌿',
    scientificName: 'Azadirachta indica',
    category: 'Medicinal',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 40,
    moistureMin: 25,
    moistureMax: 50,
    phMin: 6.2,
    phMax: 7.8,
    description:
      'Hardy Indian medicinal evergreen tree valued for natural pest control; drought-tolerant once established in full sun.',
  },
  {
    aliases: ['marigold', 'genda', 'tagetes'],
    icon: '🌼',
    scientificName: 'Tagetes erecta',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 16,
    tempMax: 32,
    moistureMin: 40,
    moistureMax: 65,
    phMin: 6.0,
    phMax: 7.2,
    description:
      'Bright garden companion flower that deters root nematodes and thrives under full sun with moderate watering.',
  },
  {
    aliases: ['mint', 'pudina', 'peppermint', 'spearmint'],
    icon: '🌱',
    scientificName: 'Mentha spicata',
    category: 'Herb',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 15,
    tempMax: 28,
    moistureMin: 60,
    moistureMax: 80,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Aromatic culinary herb preferring consistently moist, nitrogen-rich loam and morning sun with afternoon shade.',
  },
  {
    aliases: ['spinach', 'palak'],
    icon: '🥬',
    scientificName: 'Spinacia oleracea',
    category: 'Vegetable',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 12,
    tempMax: 24,
    moistureMin: 55,
    moistureMax: 78,
    phMin: 6.5,
    phMax: 7.5,
    description:
      'Nutrient-dense leafy green preferring cool temperatures, moist soil, and nitrogen-rich organic compost.',
  },
  {
    aliases: ['chili', 'chilli', 'mirch', 'pepper', 'capsicum'],
    icon: '🌶️',
    scientificName: 'Capsicum annuum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 33,
    moistureMin: 45,
    moistureMax: 68,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Warm-season fruiting spice crop needing 6+ hours of direct sun, moderate moisture, and potassium during flowering.',
  },
  {
    aliases: ['hibiscus', 'gudhal', 'shoe flower'],
    icon: '🌺',
    scientificName: 'Hibiscus rosa-sinensis',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 34,
    moistureMin: 50,
    moistureMax: 72,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Showy tropical bloomer preferring bright sun, evenly moist slightly acidic soil, and regular potassium feeding.',
  },
  {
    aliases: ['cactus', 'prickly pear', 'saguaro'],
    icon: '🌵',
    scientificName: 'Cactaceae spp.',
    category: 'Succulent',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 38,
    moistureMin: 10,
    moistureMax: 25,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Desert succulent storing water in ribbed stems; requires ultra-fast sandy drainage and infrequent deep watering.',
  },
  {
    aliases: ['bamboo', 'lucky bamboo'],
    icon: '🎋',
    scientificName: 'Dracaena sanderiana',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 18,
    tempMax: 32,
    moistureMin: 55,
    moistureMax: 80,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Graceful indoor foliage plant thriving in filtered light and chlorine-free moist pebbles or well-drained soil.',
  },
  {
    aliases: ['orchid', 'phalaenopsis'],
    icon: '🪷',
    scientificName: 'Phalaenopsis aphrodite',
    category: 'Flowering',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 18,
    tempMax: 28,
    moistureMin: 40,
    moistureMax: 60,
    phMin: 5.5,
    phMax: 6.5,
    description:
      'Epiphytic bloomer thriving in chunky bark medium, high humidity, bright indirect light, and weekly soaking.',
  },
  {
    aliases: ['lavender'],
    icon: '🪻',
    scientificName: 'Lavandula angustifolia',
    category: 'Herb',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 15,
    tempMax: 30,
    moistureMin: 20,
    moistureMax: 42,
    phMin: 6.5,
    phMax: 7.8,
    description:
      'Fragrant Mediterranean herb preferring gritty alkaline soil, intense sunshine, and dry intervals between waterings.',
  },
  {
    aliases: ['coriander', 'dhaniya', 'cilantro'],
    icon: '🌿',
    scientificName: 'Coriandrum sativum',
    category: 'Herb',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 15,
    tempMax: 26,
    moistureMin: 50,
    moistureMax: 70,
    phMin: 6.2,
    phMax: 6.8,
    description:
      'Fast-growing kitchen herb that prefers mild weather, light well-drained loam, and even soil moisture.',
  },
  {
    aliases: ['curry leaf', 'kadi patta', 'kadipatta'],
    icon: '🌿',
    scientificName: 'Murraya koenigii',
    category: 'Medicinal',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 36,
    moistureMin: 40,
    moistureMax: 65,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Aromatic tropical leaf shrub thriving in warm sunlight, iron-rich loamy soil, and moderate watering.',
  },
  {
    aliases: ['jasmine', 'mogra', 'chameli'],
    icon: '🌼',
    scientificName: 'Jasminum sambac',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 34,
    moistureMin: 48,
    moistureMax: 70,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Sweetly scented white flowering shrub thriving in 6+ hours of sunlight, organic compost, and even moisture.',
  },
  {
    aliases: ['bougainvillea'],
    icon: '🌺',
    scientificName: 'Bougainvillea spectabilis',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 38,
    moistureMin: 25,
    moistureMax: 48,
    phMin: 5.5,
    phMax: 6.5,
    description:
      'Drought-hardy ornamental climber producing vibrant bracts when exposed to intense sunlight and mild dry spells.',
  },
  {
    aliases: ['lemon', 'nimbu', 'citrus'],
    icon: '🍋',
    scientificName: 'Citrus limon',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 34,
    moistureMin: 45,
    moistureMax: 68,
    phMin: 5.8,
    phMax: 6.8,
    description:
      'Sunlight-loving citrus shrub needing deep watering, micronutrient sprays, and well-aerated loamy soil.',
  },
  {
    aliases: ['guava', 'amrud'],
    icon: '🍐',
    scientificName: 'Psidium guajava',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 35,
    moistureMin: 45,
    moistureMax: 68,
    phMin: 5.5,
    phMax: 7.5,
    description:
      'Resilient tropical fruit tree adapting across soil types when given full sun and balanced compost feeding.',
  },
  {
    aliases: ['pomegranate', 'anar'],
    icon: '🍎',
    scientificName: 'Punica granatum',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 38,
    moistureMin: 35,
    moistureMax: 58,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Sun-loving fruiting shrub tolerant of dry heat; prefers well-drained soil and steady moisture during fruit fill.',
  },
  {
    aliases: ['papaya', 'papita'],
    icon: '🍈',
    scientificName: 'Carica papaya',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 22,
    tempMax: 36,
    moistureMin: 50,
    moistureMax: 72,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Fast-growing tropical fruit crop requiring zero waterlogging, warm air, and rich organic nutrition.',
  },
  {
    aliases: ['banana', 'kela'],
    icon: '🍌',
    scientificName: 'Musa acuminata',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 22,
    tempMax: 35,
    moistureMin: 60,
    moistureMax: 82,
    phMin: 5.8,
    phMax: 6.8,
    description:
      'Moisture- and potassium-hungry tropical herbaceous plant needing warm humid weather and rich mulched loam.',
  },
  {
    aliases: ['basil', 'sweet basil'],
    icon: '🌿',
    scientificName: 'Ocimum basilicum',
    category: 'Herb',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 30,
    moistureMin: 50,
    moistureMax: 70,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Culinary herb requiring warm sunshine, consistent soil moisture, and regular pinching of top shoots.',
  },
  {
    aliases: ['rosemary'],
    icon: '🌿',
    scientificName: 'Salvia rosmarinus',
    category: 'Herb',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 14,
    tempMax: 29,
    moistureMin: 25,
    moistureMax: 45,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Woody Mediterranean herb thriving in sandy well-drained pots, full sun, and crisp airflow.',
  },
  {
    aliases: ['thyme'],
    icon: '🌿',
    scientificName: 'Thymus vulgaris',
    category: 'Herb',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 15,
    tempMax: 28,
    moistureMin: 25,
    moistureMax: 48,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Low-growing aromatic herb tolerating lean gravelly soils, full sun, and light watering.',
  },
  {
    aliases: ['oregano'],
    icon: '🌿',
    scientificName: 'Origanum vulgare',
    category: 'Herb',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 16,
    tempMax: 30,
    moistureMin: 30,
    moistureMax: 52,
    phMin: 6.2,
    phMax: 7.5,
    description:
      'Hardy culinary herb delivering strongest essential oils in bright sunshine and well-drained soil.',
  },
  {
    aliases: ['peace lily', 'spathiphyllum'],
    icon: '🤍',
    scientificName: 'Spathiphyllum wallisii',
    category: 'Indoor Foliage',
    sunlightCategory: 'Low to Medium Light',
    tempMin: 18,
    tempMax: 29,
    moistureMin: 50,
    moistureMax: 70,
    phMin: 5.8,
    phMax: 6.5,
    description:
      'Elegant shade-loving indoor plant with white spathes; droops gently when thirsty and rebounds fast after watering.',
  },
  {
    aliases: ['spider plant', 'chlorophytum'],
    icon: '🪴',
    scientificName: 'Chlorophytum comosum',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 16,
    tempMax: 28,
    moistureMin: 40,
    moistureMax: 65,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Air-purifying indoor hanging plant resilient to varied light; prefers filtered water to avoid brown tips.',
  },
  {
    aliases: ['monstera', 'swiss cheese plant'],
    icon: '🪴',
    scientificName: 'Monstera deliciosa',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 18,
    tempMax: 30,
    moistureMin: 45,
    moistureMax: 65,
    phMin: 5.5,
    phMax: 7.0,
    description:
      'Tropical fenestrated climber thriving in chunky airy aroid mix, bright indirect sun, and moderate humidity.',
  },
  {
    aliases: ['fiddle leaf fig', 'ficus lyrata'],
    icon: '🪴',
    scientificName: 'Ficus lyrata',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 18,
    tempMax: 29,
    moistureMin: 40,
    moistureMax: 60,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Architectural indoor tree requiring steady bright filtered light and consistent weekly watering without wet feet.',
  },
  {
    aliases: ['rubber plant', 'ficus elastica'],
    icon: '🪴',
    scientificName: 'Ficus elastica',
    category: 'Indoor Foliage',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 17,
    tempMax: 30,
    moistureMin: 35,
    moistureMax: 58,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Glossy burgundy-green indoor tree appreciating bright indirect light and top-inch drying between waterings.',
  },
  {
    aliases: ['strawberry'],
    icon: '🍓',
    scientificName: 'Fragaria × ananassa',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 15,
    tempMax: 26,
    moistureMin: 55,
    moistureMax: 75,
    phMin: 5.5,
    phMax: 6.5,
    description:
      'Sweet runner berry preferring slightly acidic organic loam, mulched crowns, and steady morning sunlight.',
  },
  {
    aliases: ['cucumber', 'kheera'],
    icon: '🥒',
    scientificName: 'Cucumis sativus',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 32,
    moistureMin: 60,
    moistureMax: 80,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Fast-vining summer vegetable requiring trellising, generous soil moisture, and warm direct sunshine.',
  },
  {
    aliases: ['brinjal', 'eggplant', 'baingan', 'aubergine'],
    icon: '🍆',
    scientificName: 'Solanum melongena',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 21,
    tempMax: 34,
    moistureMin: 50,
    moistureMax: 70,
    phMin: 5.8,
    phMax: 6.8,
    description:
      'Heat-loving Solanaceae vegetable requiring full sunlight, fertile compost-rich beds, and steady watering.',
  },
  {
    aliases: ['okra', 'bhindi', 'ladyfinger'],
    icon: '🫛',
    scientificName: 'Abelmoschus esculentus',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 22,
    tempMax: 36,
    moistureMin: 48,
    moistureMax: 68,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Warm-weather monsoon and summer crop flourishing in direct sun with deep loamy soil and regular harvests.',
  },
  {
    aliases: ['radish', 'mooli'],
    icon: '🥕',
    scientificName: 'Raphanus sativus',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 12,
    tempMax: 24,
    moistureMin: 55,
    moistureMax: 72,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Quick-maturing root vegetable needing loose sandy loam and steady moisture for crisp non-woody roots.',
  },
  {
    aliases: ['carrot', 'gajar'],
    icon: '🥕',
    scientificName: 'Daucus carota',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 14,
    tempMax: 25,
    moistureMin: 50,
    moistureMax: 70,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Cool-season taproot crop thriving in deep stone-free sandy soil with uniform moisture and potassium.',
  },
  {
    aliases: ['potato', 'aloo'],
    icon: '🥔',
    scientificName: 'Solanum tuberosum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 15,
    tempMax: 25,
    moistureMin: 55,
    moistureMax: 75,
    phMin: 5.2,
    phMax: 6.4,
    description:
      'Tuber crop preferring cool nights, slightly acidic loose hilled soil, and consistent moisture during tuber bulking.',
  },
  {
    aliases: ['onion', 'pyaz'],
    icon: '🧅',
    scientificName: 'Allium cepa',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 14,
    tempMax: 28,
    moistureMin: 45,
    moistureMax: 65,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Bulb crop needing loose fertile loam, full sunlight, and reduced watering once necks begin to soften.',
  },
  {
    aliases: ['garlic', 'lahsun'],
    icon: '🧄',
    scientificName: 'Allium sativum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 12,
    tempMax: 26,
    moistureMin: 45,
    moistureMax: 65,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Hardy clove bulb thriving in full winter sun, rich well-drained loam, and moderate watering.',
  },
  {
    aliases: ['ginger', 'adrak'],
    icon: '🫚',
    scientificName: 'Zingiber officinale',
    category: 'Medicinal',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 20,
    tempMax: 32,
    moistureMin: 60,
    moistureMax: 78,
    phMin: 5.5,
    phMax: 6.5,
    description:
      'Medicinal aromatic rhizome flourishing in filtered shade, warm humidity, and rich humus-laden loam.',
  },
  {
    aliases: ['turmeric', 'haldi'],
    icon: '🌿',
    scientificName: 'Curcuma longa',
    category: 'Medicinal',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 20,
    tempMax: 34,
    moistureMin: 60,
    moistureMax: 80,
    phMin: 5.5,
    phMax: 6.8,
    description:
      'Tropical rhizome crop requiring warm humid air, partial shade, and organic mulch for plump golden roots.',
  },
  {
    aliases: ['ashwagandha'],
    icon: '🌿',
    scientificName: 'Withania somnifera',
    category: 'Medicinal',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 36,
    moistureMin: 25,
    moistureMax: 48,
    phMin: 6.8,
    phMax: 8.0,
    description:
      'Adaptogenic Ayurvedic shrub adapted to dry sunny climates and well-drained sandy loam.',
  },
  {
    aliases: ['brahmi', 'bacopa'],
    icon: '🌱',
    scientificName: 'Bacopa monnieri',
    category: 'Medicinal',
    sunlightCategory: 'Partial Sun (4-6 hrs)',
    tempMin: 20,
    tempMax: 34,
    moistureMin: 70,
    moistureMax: 90,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Moisture-loving wetland Ayurvedic herb thriving in continuously damp soil and gentle sunlight.',
  },
  {
    aliases: ['lotus', 'kamal'],
    icon: '🪷',
    scientificName: 'Nelumbo nucifera',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 20,
    tempMax: 35,
    moistureMin: 85,
    moistureMax: 100,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Aquatic perennial needing heavy clay tub substrate submerged under sunlit calm water.',
  },
  {
    aliases: ['dahlia'],
    icon: '🌸',
    scientificName: 'Dahlia pinnata',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 16,
    tempMax: 28,
    moistureMin: 45,
    moistureMax: 68,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Spectacular tuberous bloomer loving bright morning sun, rich well-drained soil, and sturdy staking.',
  },
  {
    aliases: ['chrysanthemum', 'guldaudi'],
    icon: '🌼',
    scientificName: 'Chrysanthemum morifolium',
    category: 'Flowering',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 14,
    tempMax: 26,
    moistureMin: 48,
    moistureMax: 68,
    phMin: 6.0,
    phMax: 6.8,
    description:
      'Autumn-blooming garden favorite thriving in cool sunny conditions, regular pinching, and balanced NPK.',
  },
  {
    aliases: ['jade', 'crassula'],
    icon: '🪴',
    scientificName: 'Crassula ovata',
    category: 'Succulent',
    sunlightCategory: 'Bright Indirect Light',
    tempMin: 16,
    tempMax: 29,
    moistureMin: 15,
    moistureMax: 35,
    phMin: 6.0,
    phMax: 7.0,
    description:
      'Woody-stemmed succulent storing moisture in glossy oval leaves; water only after soil completely dries.',
  },
  {
    aliases: ['fern', 'boston fern'],
    icon: '🌿',
    scientificName: 'Nephrolepis exaltata',
    category: 'Indoor Foliage',
    sunlightCategory: 'Low to Medium Light',
    tempMin: 16,
    tempMax: 26,
    moistureMin: 58,
    moistureMax: 78,
    phMin: 5.5,
    phMax: 6.5,
    description:
      'Feathery shade-tolerant indoor foliage plant requiring high humidity, misting, and evenly moist peat soil.',
  },
  {
    aliases: ['wheat', 'gehun'],
    icon: '🌾',
    scientificName: 'Triticum aestivum',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 12,
    tempMax: 25,
    moistureMin: 45,
    moistureMax: 68,
    phMin: 6.0,
    phMax: 7.5,
    description:
      'Rabi cereal grain thriving in cool sunny winters, fertile loam, and well-timed irrigation at crown-root stage.',
  },
  {
    aliases: ['rice', 'paddy', 'dhan'],
    icon: '🌾',
    scientificName: 'Oryza sativa',
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 22,
    tempMax: 35,
    moistureMin: 75,
    moistureMax: 95,
    phMin: 5.5,
    phMax: 6.8,
    description:
      'Warm-season staple cereal thriving in high moisture clay-loam soils and abundant monsoon sunlight.',
  },
];

export function autoFillPlantDetails(rawName: string): AutoFillResult {
  const query = rawName.trim().toLowerCase();

  // 1. Check built-in default plants first
  const defaultMatch = DEFAULT_PLANTS.find(
    (p) =>
      p.name.toLowerCase() === query ||
      p.name.toLowerCase().includes(query) ||
      query.includes(p.name.toLowerCase().split(' ')[0])
  );
  if (defaultMatch && query.length >= 3) {
    return {
      icon: defaultMatch.icon,
      scientificName: defaultMatch.scientificName,
      category: defaultMatch.category,
      sunlightCategory: defaultMatch.sunlightCategory,
      tempMin: defaultMatch.temperature.min,
      tempMax: defaultMatch.temperature.max,
      moistureMin: defaultMatch.moisture.min,
      moistureMax: defaultMatch.moisture.max,
      phMin: defaultMatch.soilPh.min,
      phMax: defaultMatch.soilPh.max,
      description: defaultMatch.description,
      matchedExact: true,
    };
  }

  // 2. Check comprehensive 50+ Botanical Auto-Fill DB
  if (query.length >= 2) {
    const dbMatch = BOTANICAL_AUTOFILL_DB.find((rec) =>
      rec.aliases.some((alias) => query.includes(alias) || alias.includes(query))
    );
    if (dbMatch) {
      return {
        icon: dbMatch.icon,
        scientificName: dbMatch.scientificName,
        category: dbMatch.category,
        sunlightCategory: dbMatch.sunlightCategory,
        tempMin: dbMatch.tempMin,
        tempMax: dbMatch.tempMax,
        moistureMin: dbMatch.moistureMin,
        moistureMax: dbMatch.moistureMax,
        phMin: dbMatch.phMin,
        phMax: dbMatch.phMax,
        description: dbMatch.description,
        matchedExact: true,
      };
    }
  }

  // 3. Smart Botanical Keyword & Category Inference Fallback
  const cleanTitle = rawName.trim() || 'Garden Plant';
  const capitalized = cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1);

  if (/(cactus|succulent|agave|haworthia|sedum|echeveria)/.test(query)) {
    return {
      icon: '🌵',
      scientificName: `${capitalized} (Succulenta sp.)`,
      category: 'Succulent',
      sunlightCategory: 'Bright Indirect Light',
      tempMin: 18,
      tempMax: 35,
      moistureMin: 15,
      moistureMax: 35,
      phMin: 6.2,
      phMax: 7.5,
      description: `${capitalized} stores moisture in fleshy tissues. Grow in fast-draining sandy mix and water only when soil dries out completely.`,
      matchedExact: false,
    };
  }

  if (/(herb|mint|basil|sage|dill|parsley|fennel|tea)/.test(query)) {
    return {
      icon: '🌿',
      scientificName: `${capitalized} (Herba officinalis)`,
      category: 'Herb',
      sunlightCategory: 'Partial Sun (4-6 hrs)',
      tempMin: 16,
      tempMax: 29,
      moistureMin: 48,
      moistureMax: 68,
      phMin: 6.0,
      phMax: 7.0,
      description: `${capitalized} develops richest aroma with morning sunshine, well-aerated compost loam, and regular tip harvesting.`,
      matchedExact: false,
    };
  }

  if (/(lily|flower|rose|tulip|daisy|petunia|zinnia|geranium|blossom)/.test(query)) {
    return {
      icon: '🌸',
      scientificName: `${capitalized} (Flora hortensis)`,
      category: 'Flowering',
      sunlightCategory: 'Full Sun (6-8+ hrs)',
      tempMin: 16,
      tempMax: 30,
      moistureMin: 45,
      moistureMax: 68,
      phMin: 6.0,
      phMax: 7.0,
      description: `${capitalized} produces abundant blooms with 6+ hours of bright sunlight, phosphorus-rich compost, and steady root-zone watering.`,
      matchedExact: false,
    };
  }

  if (/(indoor|palm|ivy|pothos|philodendron|calathea|fig|foliage)/.test(query)) {
    return {
      icon: '🪴',
      scientificName: `${capitalized} (Folia domestica)`,
      category: 'Indoor Foliage',
      sunlightCategory: 'Bright Indirect Light',
      tempMin: 18,
      tempMax: 29,
      moistureMin: 40,
      moistureMax: 62,
      phMin: 5.8,
      phMax: 6.8,
      description: `${capitalized} thrives indoors near filtered window light in airy cocopeat-perlite soil; allow top inch to dry before re-watering.`,
      matchedExact: false,
    };
  }

  if (/(medicinal|ayurved|giloy|aloe|moringa|amla|tulsi)/.test(query)) {
    return {
      icon: '🌱',
      scientificName: `${capitalized} (Medica indica)`,
      category: 'Medicinal',
      sunlightCategory: 'Full Sun (6-8+ hrs)',
      tempMin: 20,
      tempMax: 36,
      moistureMin: 40,
      moistureMax: 65,
      phMin: 6.0,
      phMax: 7.4,
      description: `${capitalized} flourishes in warm sunny exposures, organic vermicompost-enriched loam, and well-drained root zones.`,
      matchedExact: false,
    };
  }

  return {
    icon: '🌱',
    scientificName: `${capitalized} (Botanica sp.)`,
    category: 'Vegetable',
    sunlightCategory: 'Full Sun (6-8+ hrs)',
    tempMin: 18,
    tempMax: 31,
    moistureMin: 48,
    moistureMax: 70,
    phMin: 6.0,
    phMax: 7.0,
    description: `${capitalized} thrives in fertile, well-drained loamy soil with balanced NPK nutrition, 5–6 hours of bright sun, and consistent watering.`,
    matchedExact: false,
  };
}
