import React, {useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {createOptimalReadingsForPlant} from '../utils/healthEngine';
import type {MetricEvaluation, PlantProfile, SensorReadings} from '../types/agrosmart';

interface RequirementDetectorViewProps {
  plant: PlantProfile;
  readings: SensorReadings;
  evaluations: MetricEvaluation[];
  overallScore: number;
  onUpdateReadings: (updater: (prev: SensorReadings) => SensorReadings) => void;
}

export const RequirementDetectorView: React.FC<RequirementDetectorViewProps> = ({
  plant,
  readings,
  evaluations,
  overallScore,
  onUpdateReadings,
}) => {
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (key: string) => {
    setCompletedActions((prev) => ({...prev, [key]: !prev[key]}));
  };

  const applyPreset = (preset: 'optimal' | 'drought' | 'scorch' | 'cold' | 'overwater') => {
    const optimal = createOptimalReadingsForPlant(plant);
    if (preset === 'optimal') {
      onUpdateReadings(() => optimal);
      return;
    }
    if (preset === 'drought') {
      onUpdateReadings((prev) => ({...prev, moisture: 14, humidity: 26}));
      return;
    }
    if (preset === 'scorch') {
      onUpdateReadings((prev) => ({...prev, sunlightLux: 52000, temperature: 39, humidity: 28}));
      return;
    }
    if (preset === 'cold') {
      onUpdateReadings((prev) => ({...prev, temperature: 8, sunlightLux: 1800}));
      return;
    }
    onUpdateReadings((prev) => ({...prev, moisture: 92, soilPh: 5.1}));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Smart Plant Requirement Detector
            </h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              CORE ENGINE
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Compares live sensor inputs against {plant.icon} {plant.name} biological rules (Low / Optimal / High) and tracks completed corrective steps.
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 flex items-center gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">Live Score:</span>
          <span className="font-mono tabular-nums text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {overallScore} / 100
          </span>
        </div>
      </div>

      {/* Scientific Condition Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {evaluations.map((metric) => {
          const isOptimal = metric.status === 'OPTIMAL';
          const checked = !!completedActions[metric.key];
          return (
            <div
              key={metric.key}
              className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {metric.label}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {metric.sensorModel}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${
                    isOptimal
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                      : metric.status === 'LOW'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                  }`}
                >
                  {isOptimal ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  )}
                  {metric.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/80">
                <div>
                  <span className="block text-[10px] font-mono uppercase text-slate-400">
                    Measured Value
                  </span>
                  <span className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white">
                    {metric.displayValue}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase text-slate-400">
                    {plant.name} Target
                  </span>
                  <span className="font-mono tabular-nums text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {metric.targetText}
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {metric.advice}
              </p>

              <label className="flex items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-emerald-950/70 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAction(metric.key)}
                  className="w-4 h-4 rounded accent-emerald-600 cursor-pointer"
                />
                <span className={checked ? 'line-through text-slate-400' : ''}>
                  Mark Completed — Verified {metric.label} action
                </span>
              </label>
            </div>
          );
        })}
      </div>

      {/* Interactive Student Simulation Lab */}
      <section className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Student Simulation Lab
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Drag sliders to test dry soil, scorching sun, cold air, or acid/alkaline soil in real time.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset('drought')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer"
            >
              Simulate Dry Soil
            </button>
            <button
              type="button"
              onClick={() => applyPreset('scorch')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 cursor-pointer"
            >
              Scorching Sun
            </button>
            <button
              type="button"
              onClick={() => applyPreset('cold')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 cursor-pointer"
            >
              Cold Air
            </button>
            <button
              type="button"
              onClick={() => applyPreset('overwater')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/25 cursor-pointer"
            >
              Overwatered
            </button>
            <button
              type="button"
              onClick={() => applyPreset('optimal')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Optimal
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Moisture Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-500" />
                Soil Moisture
              </span>
              <span className="font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                {readings.moisture}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={readings.moisture}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, moisture: Number(e.target.value)}))
              }
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Sunlight Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Sunlight Intensity
              </span>
              <span className="font-mono tabular-nums font-bold text-amber-600 dark:text-amber-400">
                {Math.round(readings.sunlightLux).toLocaleString()} Lux
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={60000}
              step={500}
              value={readings.sunlightLux}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, sunlightLux: Number(e.target.value)}))
              }
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Air Temperature
              </span>
              <span className="font-mono tabular-nums font-bold text-rose-600 dark:text-rose-400">
                {readings.temperature.toFixed(1)}°C
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={45}
              step={0.5}
              value={readings.temperature}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, temperature: Number(e.target.value)}))
              }
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Humidity Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Air Humidity
              </span>
              <span className="font-mono tabular-nums font-bold text-cyan-600 dark:text-cyan-400">
                {readings.humidity}%
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={95}
              value={readings.humidity}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, humidity: Number(e.target.value)}))
              }
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Soil pH Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Soil pH Level
              </span>
              <span className="font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                {readings.soilPh.toFixed(1)} pH
              </span>
            </div>
            <input
              type="range"
              min={4.0}
              max={9.0}
              step={0.1}
              value={readings.soilPh}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, soilPh: Number(e.target.value)}))
              }
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Soil Fertility Slider */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Soil Fertility (EC)
              </span>
              <span className="font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                {readings.fertilityEc.toFixed(2)} mS/cm
              </span>
            </div>
            <input
              type="range"
              min={0.2}
              max={4.0}
              step={0.1}
              value={readings.fertilityEc}
              onChange={(e) =>
                onUpdateReadings((p) => ({...p, fertilityEc: Number(e.target.value)}))
              }
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
