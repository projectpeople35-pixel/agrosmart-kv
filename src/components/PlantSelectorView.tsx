import React, {useMemo, useState} from 'react';
import {Check, Plus, Search, Sparkles, X} from 'lucide-react';
import {autoFillPlantDetails} from '../data/plants';
import type {PlantCategory, PlantProfile, SunlightCategory} from '../types/agrosmart';

interface PlantSelectorViewProps {
  plants: PlantProfile[];
  selectedPlantId: string;
  onSelectPlant: (id: string) => void;
  onAddPlant: (newPlant: PlantProfile) => void;
}

const CATEGORIES: ('All' | PlantCategory)[] = [
  'All',
  'Vegetable',
  'Herb',
  'Flowering',
  'Indoor Foliage',
  'Medicinal',
  'Succulent',
];

const SUNLIGHT_OPTIONS: SunlightCategory[] = [
  'Full Sun (6-8+ hrs)',
  'Partial Sun (4-6 hrs)',
  'Bright Indirect Light',
  'Low to Medium Light',
];

const QUICK_AUTOFILL_SAMPLES = ['Mango', 'Neem', 'Lavender', 'Orchid', 'Bamboo', 'Strawberry'];

export const PlantSelectorView: React.FC<PlantSelectorViewProps> = ({
  plants,
  selectedPlantId,
  onSelectPlant,
  onAddPlant,
}) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | PlantCategory>('All');
  const [modalOpen, setModalOpen] = useState(false);

  // Modal Form State
  const [commonName, setCommonName] = useState('');
  const [icon, setIcon] = useState('🌱');
  const [scientificName, setScientificName] = useState('');
  const [category, setCategory] = useState<PlantCategory>('Vegetable');
  const [sunlightCategory, setSunlightCategory] = useState<SunlightCategory>('Full Sun (6-8+ hrs)');
  const [tempMin, setTempMin] = useState(18);
  const [tempMax, setTempMax] = useState(30);
  const [moistureMin, setMoistureMin] = useState(45);
  const [moistureMax, setMoistureMax] = useState(70);
  const [phMin, setPhMin] = useState(6.0);
  const [phMax, setPhMax] = useState(7.0);
  const [description, setDescription] = useState('');
  const [autoFillFeedback, setAutoFillFeedback] = useState<string | null>(null);

  const filteredPlants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return plants.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.scientificName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [plants, search, activeCategory]);

  const handleAutoFill = (nameOverride?: string) => {
    const targetName = (nameOverride ?? commonName).trim();
    if (!targetName) {
      setAutoFillFeedback('Enter a plant common name first (e.g., Mango, Neem, Orchid).');
      return;
    }
    if (nameOverride) {
      setCommonName(nameOverride);
    }
    const result = autoFillPlantDetails(targetName);
    setIcon(result.icon);
    setScientificName(result.scientificName);
    setCategory(result.category);
    setSunlightCategory(result.sunlightCategory);
    setTempMin(result.tempMin);
    setTempMax(result.tempMax);
    setMoistureMin(result.moistureMin);
    setMoistureMax(result.moistureMax);
    setPhMin(result.phMin);
    setPhMax(result.phMax);
    setDescription(result.description);
    setAutoFillFeedback(
      result.matchedExact
        ? `Botanical profile matched for "${targetName}" and all fields populated.`
        : `Smart botanical defaults generated for "${targetName}". Review or customize before saving.`
    );
  };

  const resetModal = () => {
    setCommonName('');
    setIcon('🌱');
    setScientificName('');
    setCategory('Vegetable');
    setSunlightCategory('Full Sun (6-8+ hrs)');
    setTempMin(18);
    setTempMax(30);
    setMoistureMin(45);
    setMoistureMax(70);
    setPhMin(6.0);
    setPhMax(7.0);
    setDescription('');
    setAutoFillFeedback(null);
  };

  const handleSavePlant = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commonName.trim();
    if (!trimmed) return;

    const luxRange =
      sunlightCategory === 'Full Sun (6-8+ hrs)'
        ? {min: 18000, max: 45000}
        : sunlightCategory === 'Partial Sun (4-6 hrs)'
          ? {min: 9000, max: 24000}
          : sunlightCategory === 'Bright Indirect Light'
            ? {min: 3000, max: 12000}
            : {min: 1000, max: 8000};

    const newProfile: PlantProfile = {
      id: `custom-${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name: trimmed,
      icon: icon.trim() || '🌱',
      scientificName: scientificName.trim() || `${trimmed} sp.`,
      category,
      sunlightCategory,
      moisture: {min: Math.min(moistureMin, moistureMax), max: Math.max(moistureMin, moistureMax)},
      sunlightLux: luxRange,
      temperature: {min: Math.min(tempMin, tempMax), max: Math.max(tempMin, tempMax)},
      humidity: {min: 40, max: 70},
      soilPh: {min: Math.min(phMin, phMax), max: Math.max(phMin, phMax)},
      fertilityEc: {min: 1.2, max: 2.2},
      npkRatio: 'N: 110 · P: 60 · K: 140 ppm',
      description:
        description.trim() ||
        `Custom profile for ${trimmed} maintaining ${moistureMin}–${moistureMax}% moisture and ${tempMin}–${tempMax}°C temperature.`,
      wateringGuide: `Maintain soil moisture between ${moistureMin}% and ${moistureMax}% for healthy root hydration.`,
      sunlightGuide: `Provide ${sunlightCategory} (${luxRange.min.toLocaleString()}–${luxRange.max.toLocaleString()} Lux).`,
      soilGuide: `Target soil pH ${phMin.toFixed(1)}–${phMax.toFixed(1)} with balanced organic compost.`,
      isCustom: true,
    };

    onAddPlant(newProfile);
    resetModal();
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Select Your Plant Species
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Choose a botanical profile to calibrate AGROSMART thresholds or create a custom species with instant Auto-Fill.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Custom Plant
        </button>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search plants by common name, scientific name, or category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-900/60 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-[#07110c] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Plant Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPlants.map((plant) => {
          const isSelected = plant.id === selectedPlantId;
          return (
            <button
              key={plant.id}
              type="button"
              onClick={() => onSelectPlant(plant.id)}
              className={`text-left rounded-xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? 'bg-emerald-600/10 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500/40'
                  : 'bg-white dark:bg-[#0b1611] border-slate-200 dark:border-emerald-950/90 hover:border-emerald-500/50'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-3xl shrink-0" aria-hidden="true">
                      {plant.icon}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white truncate">
                        {plant.name}
                      </h3>
                      <p className="text-xs italic text-slate-500 dark:text-slate-400 truncate">
                        {plant.scientificName}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-emerald-500 text-slate-950 shrink-0">
                      <Check className="w-3 h-3" />
                      ACTIVE
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-400/80">
                  <span>{plant.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>pH {plant.soilPh.min}–{plant.soilPh.max}</span>
                  {plant.isCustom && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-cyan-600 dark:text-cyan-400">Custom</span>
                    </>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
                  {plant.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-emerald-950/80 text-xs">
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase">Moisture</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                    {plant.moisture.min}–{plant.moisture.max}%
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase">Temp</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                    {plant.temperature.min}–{plant.temperature.max}°C
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase">Light</span>
                  <span className="font-semibold text-slate-900 dark:text-white truncate block">
                    {plant.sunlightCategory.split(' ')[0]} {plant.sunlightCategory.split(' ')[1]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Add Custom Plant Modal with Auto-Fill */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#091510] border border-slate-200 dark:border-emerald-800/60 shadow-2xl overflow-hidden my-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-emerald-950/80">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Add New Plant Species
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Type any plant name and click Auto-Fill Plant Details to populate botanical parameters automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-emerald-950/70 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlant} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Plant Common Name + Prominent Auto-Fill Button */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Plant Common Name *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    value={commonName}
                    onChange={(e) => setCommonName(e.target.value)}
                    placeholder="e.g., Mango, Neem, Marigold, Lavender, Orchid..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleAutoFill()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    ✨ Auto-Fill Plant Details
                  </button>
                </div>

                {/* Quick sample triggers */}
                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">Try Auto-Fill:</span>
                  {QUICK_AUTOFILL_SAMPLES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => handleAutoFill(sample)}
                      className="px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 cursor-pointer"
                    >
                      {sample}
                    </button>
                  ))}
                </div>

                {autoFillFeedback && (
                  <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-2">
                    {autoFillFeedback}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Icon (Emoji)
                  </label>
                  <input
                    type="text"
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Scientific Name (Genus species)
                  </label>
                  <input
                    type="text"
                    value={scientificName}
                    onChange={(e) => setScientificName(e.target.value)}
                    placeholder="e.g., Mangifera indica"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm italic text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PlantCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Sunlight Category
                  </label>
                  <select
                    value={sunlightCategory}
                    onChange={(e) => setSunlightCategory(e.target.value as SunlightCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    {SUNLIGHT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Ideal Temp Range (°C)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={tempMin}
                      onChange={(e) => setTempMin(Number(e.target.value))}
                      aria-label="Min Temperature"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                    <input
                      type="number"
                      value={tempMax}
                      onChange={(e) => setTempMax(Number(e.target.value))}
                      aria-label="Max Temperature"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Ideal Soil Moisture (%)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={moistureMin}
                      onChange={(e) => setMoistureMin(Number(e.target.value))}
                      aria-label="Min Soil Moisture"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                    <input
                      type="number"
                      value={moistureMax}
                      onChange={(e) => setMoistureMax(Number(e.target.value))}
                      aria-label="Max Soil Moisture"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Preferred Soil pH
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      step="0.1"
                      value={phMin}
                      onChange={(e) => setPhMin(Number(e.target.value))}
                      aria-label="Min Soil pH"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                    <input
                      type="number"
                      step="0.1"
                      value={phMax}
                      onChange={(e) => setPhMax(Number(e.target.value))}
                      aria-label="Max Soil pH"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm font-mono text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Short Description & Care Advice
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe sunlight needs, watering frequency, and soil mix..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#060e0a] border border-slate-200 dark:border-emerald-900/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-emerald-950/80">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-emerald-950/60 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                >
                  Save & Monitor Plant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
