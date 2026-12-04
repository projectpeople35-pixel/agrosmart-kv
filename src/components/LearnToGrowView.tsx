import React, {useState} from 'react';
import {Award, BookOpen, CheckCircle2, RotateCcw, Sprout, XCircle} from 'lucide-react';
import {LEARN_CARDS, SCIENCE_QUIZ} from '../data/learningAndHardware';

export const LearnToGrowView: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = SCIENCE_QUIZ.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Learn to Grow — 9th Grade Plant Science
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Visual NCERT-aligned botany and agricultural IoT lessons, followed by an interactive knowledge check.
        </p>
      </div>

      {/* 6 Illustrated 9th-Grade Science Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {LEARN_CARDS.map((card) => (
          <article
            key={card.id}
            className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] w-full bg-[#07150f] relative overflow-hidden">
              {!failedImages[card.id] ? (
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({...prev, [card.id]: true}))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-emerald-950 to-[#06110c]">
                  <Sprout className="w-10 h-10 text-emerald-400 mb-2" />
                  <span className="font-display text-sm font-semibold text-emerald-200">
                    {card.title}
                  </span>
                </div>
              )}
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {card.chapter}
                </span>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.summary}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200/80 dark:border-emerald-950/80">
                <p className="text-[11px] leading-relaxed text-emerald-800 dark:text-emerald-300 font-medium">
                  {card.scienceFact}
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Interactive 9th Grade Science Quiz */}
      <section className="rounded-2xl bg-white dark:bg-[#0b1611] border border-slate-200 dark:border-emerald-950/90 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                9th Grade Botany & Smart Farming Quiz
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select an answer for each question to test your understanding.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
              <Award className="w-4 h-4" />
              Score: {correctCount} / {SCIENCE_QUIZ.length}
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#07110c] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-emerald-900/60 hover:border-emerald-500/50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Quiz
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {SCIENCE_QUIZ.map((q, idx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#07110c] border border-slate-200 dark:border-emerald-950/80 space-y-3"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {idx + 1}. {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const rightOpt = q.correctIndex === optIdx;
                    let btnStyle =
                      'bg-white dark:bg-[#0b1611] border-slate-200 dark:border-emerald-900/60 text-slate-700 dark:text-slate-200 hover:border-emerald-500/50';
                    if (isAnswered) {
                      if (rightOpt) {
                        btnStyle =
                          'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold';
                      } else if (selected) {
                        btnStyle =
                          'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({...prev, [q.id]: optIdx}))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`flex items-start gap-2 text-xs p-2.5 rounded-lg ${
                      isCorrect
                        ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                        : 'bg-rose-500/10 text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
