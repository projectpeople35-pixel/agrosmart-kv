import React, {useState} from 'react';
import {
  Award,
  GraduationCap,
  HeartHandshake,
  Leaf,
  LifeBuoy,
  Users,
} from 'lucide-react';
import {
  GREEN_MISSION_CARDS,
  GUIDANCE_MENTORS,
  STUDENT_TEAM,
  TROUBLESHOOTER_CASES,
} from '../data/learningAndHardware';

export const AboutProjectView: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState(TROUBLESHOOTER_CASES[0].id);
  const activeCase =
    TROUBLESHOOTER_CASES.find((c) => c.id === activeCaseId) ?? TROUBLESHOOTER_CASES[0];

  return (
    <div className="space-y-8">
      {/* School Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-emerald-950 via-[#0a1c14] to-[#07110c] border border-emerald-800/40 p-6 lg:p-8 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border border-emerald-500/40 bg-[#082315] shrink-0 shadow-lg">
            <img
              src="/assets/aistudio/logo.png_95bd6168.jpg"
              alt="AGROSMART V2.5 Official Logo"
              className="w-full h-full object-cover scale-[1.16]"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-emerald-300 mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>PM SHRI Kendriya Vidyalaya Ambernath - Shift 1</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
              AGROSMART V2.5 — Student Innovation for Sustainable Plant Care
            </h1>
            <p className="text-sm text-slate-300 mt-2.5 max-w-3xl leading-relaxed">
              Designed and engineered by students of PM SHRI Kendriya Vidyalaya Ambernath - Shift 1 to empower households, school gardens, and beginner growers with accurate, sensor-driven plant requirement detection.
            </p>
          </div>
        </div>
      </section>

      {/* Student Team Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Users className="w-5 h-5 text-emerald-500" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Student Innovation Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {STUDENT_TEAM.map((member) => (
            <div
              key={member.name}
              className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-600/15 border border-emerald-500/35 flex items-center justify-center font-display font-bold text-sm text-emerald-700 dark:text-emerald-300">
                {member.initials}
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {member.role}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {member.focus}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Inspiration & Guidance Tribute Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <HeartHandshake className="w-5 h-5 text-emerald-500" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Our Inspiration & Guidance
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GUIDANCE_MENTORS.map((mentor) => (
            <div
              key={mentor.name}
              className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 space-y-2"
            >
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Award className="w-4 h-4 shrink-0" />
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {mentor.name}
                </h3>
              </div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {mentor.title}
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {mentor.tribute}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SAVE A PLANT: Interactive Problem Troubleshooter (4-Phase Recovery Protocol) */}
      <section className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LifeBuoy className="w-5 h-5 text-emerald-500" />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                SAVE A PLANT: Interactive Problem Troubleshooter
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select a visible plant symptom to run our 4-phase botanical recovery protocol.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {TROUBLESHOOTER_CASES.map((item) => {
            const active = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCaseId(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-[#07110c] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50'
                }`}
              >
                {item.symptom}
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {activeCase.symptom}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {activeCase.likelyCause}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
              {activeCase.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {activeCase.phases.map((p) => (
              <div
                key={p.phase}
                className="p-3.5 rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 space-y-1.5"
              >
                <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {p.phase}
                </span>
                <h4 className="font-semibold text-xs text-slate-900 dark:text-white">
                  {p.title}
                </h4>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {p.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR GREEN MISSION 6-card grid */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Leaf className="w-5 h-5 text-emerald-500" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            OUR GREEN MISSION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {GREEN_MISSION_CARDS.map((card, i) => (
            <div
              key={card.title}
              className="rounded-xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-5 space-y-2"
            >
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                0{i + 1}. Mission Pillar
              </span>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
