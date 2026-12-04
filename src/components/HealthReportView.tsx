import React, {useMemo, useState} from 'react';
import {Printer} from 'lucide-react';
import {generateTrendHistory} from '../utils/healthEngine';
import type {MetricEvaluation, PlantProfile, SensorReadings} from '../types/agrosmart';

interface HealthReportViewProps {
  plant: PlantProfile;
  readings: SensorReadings;
  evaluations: MetricEvaluation[];
  overallScore: number;
  healthLabel: string;
}

export const HealthReportView: React.FC<HealthReportViewProps> = ({
  plant,
  readings,
  evaluations,
  overallScore,
  healthLabel,
}) => {
  const [timeframe, setTimeframe] = useState<'24h' | '7d'>('24h');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const history = useMemo(
    () => generateTrendHistory(timeframe, readings, overallScore),
    [timeframe, readings, overallScore]
  );

  // SVG chart geometry
  const width = 760;
  const height = 260;
  const padL = 44;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const toX = (idx: number) =>
    padL + (idx / Math.max(history.length - 1, 1)) * innerW;
  const toY = (val: number) => padT + innerH - (Math.min(100, Math.max(0, val)) / 100) * innerH;

  const makePath = (getter: (p: (typeof history)[number]) => number) =>
    history
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(getter(pt)).toFixed(1)}`)
      .join(' ');

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (overallScore / 100) * circumference;

  const activePoint = hoveredIndex !== null ? history[hoveredIndex] : history[history.length - 1];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Plant Health Report — {plant.icon} {plant.name}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Factor-by-factor botanical index and environmental telemetry trend analysis.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF Report
        </button>
      </div>

      {/* Top Row: 100/100 Healthy Index Circle + Factor-by-Factor Breakdown Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 flex flex-col items-center justify-center text-center gap-4">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="rgba(16, 185, 129, 0.15)"
                strokeWidth="12"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={overallScore >= 80 ? '#10b981' : overallScore >= 55 ? '#f59e0b' : '#ef4444'}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono tabular-nums text-3xl font-bold text-slate-900 dark:text-white">
                {overallScore}
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                / 100 INDEX
              </span>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Healthy Index: {healthLabel}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {plant.scientificName} · {plant.category}
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Factor-by-Factor Score Breakdown
          </h2>

          <div className="space-y-3.5">
            {evaluations.map((metric) => {
              const barColor =
                metric.score >= 85
                  ? 'bg-emerald-500'
                  : metric.score >= 60
                    ? 'bg-amber-500'
                    : 'bg-rose-500';
              return (
                <div key={metric.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {metric.label}
                      </span>
                      <span className="font-mono text-slate-400">({metric.displayValue})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {metric.status}
                      </span>
                      <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                        {metric.score}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-[#07110c] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                      style={{width: `${metric.score}%`}}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 24-Hour / 7-Day Environmental Trend History Line Chart */}
      <section className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {timeframe === '24h' ? '24-Hour' : '7-Day'} Environmental Trend History
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hover over any data point to inspect synchronized moisture, sunlight, humidity, and health score readings.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-900/60">
            <button
              type="button"
              onClick={() => setTimeframe('24h')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                timeframe === '24h'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              24 Hours
            </button>
            <button
              type="button"
              onClick={() => setTimeframe('7d')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                timeframe === '7d'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              7 Days
            </button>
          </div>
        </div>

        {/* Interactive Point Readout Bar */}
        <div className="flex flex-wrap items-center gap-5 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/80 text-xs font-mono tabular-nums">
          <span className="font-bold text-slate-900 dark:text-white">
            Point: {activePoint.label}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400">
            ● Health Score: {activePoint.healthScore}
          </span>
          <span className="text-cyan-600 dark:text-cyan-400">
            ● Moisture: {activePoint.moisture}%
          </span>
          <span className="text-amber-600 dark:text-amber-400">
            ● Sunlight: {activePoint.sunlightPct}%
          </span>
          <span className="text-rose-600 dark:text-rose-400">
            ● Temp: {activePoint.temperature}°C
          </span>
        </div>

        {/* SVG Line Chart */}
        <div className="w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
          >
            {/* Horizontal grid lines */}
            {[0, 25, 50, 75, 100].map((val) => {
              const y = toY(val);
              return (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={width - padR}
                    y2={y}
                    stroke="currentColor"
                    className="text-slate-200 dark:text-emerald-950"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] font-mono"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Lines */}
            <path
              d={makePath((p) => p.healthScore)}
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
            />
            <path
              d={makePath((p) => p.moisture)}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.5"
            />
            <path
              d={makePath((p) => p.sunlightPct)}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="5 3"
            />

            {/* X-axis Labels & Interactive Hover Columns */}
            {history.map((pt, i) => {
              const x = toX(i);
              return (
                <g
                  key={pt.label}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="cursor-crosshair"
                >
                  <rect
                    x={x - innerW / history.length / 2}
                    y={padT}
                    width={innerW / history.length}
                    height={innerH}
                    fill="transparent"
                  />
                  {hoveredIndex === i && (
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={padT + innerH}
                      stroke="#10b981"
                      strokeOpacity="0.4"
                    />
                  )}
                  <circle cx={x} cy={toY(pt.healthScore)} r="4" fill="#10b981" />
                  <circle cx={x} cy={toY(pt.moisture)} r="4" fill="#06b6d4" />
                  <circle cx={x} cy={toY(pt.sunlightPct)} r="3.5" fill="#f59e0b" />
                  <text
                    x={x}
                    y={height - 10}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>
    </div>
  );
};
