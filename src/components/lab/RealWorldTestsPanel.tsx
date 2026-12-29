import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { REAL_WORLD_SOLUTION_TESTS } from '../../data/solutionLabScenarios';
import { RichText } from '../common/RichText';

const TEST_PROGRESS_KEY = 'mindatlas_realworld_tests_v1';

function loadAnsweredMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(TEST_PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

export const RealWorldTestsPanel: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>(() => loadAnsweredMap());
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeTest = REAL_WORLD_SOLUTION_TESTS[activeIdx] ?? REAL_WORLD_SOLUTION_TESTS[0];
  const chosenOptionId = answers[activeTest.id];
  const hasAnswered = Boolean(chosenOptionId);

  const correctCount = REAL_WORLD_SOLUTION_TESTS.filter((t) => {
    const ans = answers[t.id];
    return t.options.some((o) => o.id === ans && o.isCorrect);
  }).length;
  const answeredCount = Object.keys(answers).length;

  const handleChooseOption = (optionId: string) => {
    if (hasAnswered) return;
    const next = { ...answers, [activeTest.id]: optionId };
    setAnswers(next);
    try {
      localStorage.setItem(TEST_PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleResetAll = () => {
    setAnswers({});
    setActiveIdx(0);
    try {
      localStorage.removeItem(TEST_PROGRESS_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-5">
      {/* Progress Header Strip */}
      <div className="rounded-2xl bg-white border border-black/[0.08] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#121211] text-[#C9A86A] flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#8C8A82]">
              Exame Prático de Soluções · Mundo Real (Sem Trivia)
            </div>
            <h3 className="font-editorial text-xl font-normal text-[#111110]">
              Testes de Decisão Arquitetural &amp; Post-Mortems
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="font-mono text-base font-bold text-[#111110] tabular-nums">
              {correctCount}/{REAL_WORLD_SOLUTION_TESTS.length} certas
            </div>
            <div className="text-[11px] text-[#63625C]">
              {answeredCount} de {REAL_WORLD_SOLUTION_TESTS.length} resolvidas
            </div>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleResetAll}
              className="p-2 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.05] border border-black/[0.08] text-[#63625C] cursor-pointer"
              title="Reiniciar todos os testes"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Case Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {REAL_WORLD_SOLUTION_TESTS.map((t, idx) => {
          const ans = answers[t.id];
          const isCorrect = t.options.some((o) => o.id === ans && o.isCorrect);
          const isWrong = Boolean(ans) && !isCorrect;
          const isCurrent = idx === activeIdx;

          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                  : 'bg-white text-[#3F3E3A] border-black/[0.08] hover:border-black/[0.25]'
              }`}
            >
              <span className="font-mono text-[10px] opacity-70">0{idx + 1}</span>
              <span className="truncate max-w-[180px]">{t.sector}</span>
              {isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
              {isWrong && <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Active Case Card */}
      <div
        key={activeTest.id}
        className="atlas-lens-enter rounded-2xl bg-white border border-black/[0.09] p-5 sm:p-6 space-y-5"
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#121211] text-[#C9A86A]">
              Nível {activeTest.difficulty}
            </span>
            <span className="text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAFAF8] border border-black/[0.08] text-[#4A4944]">
              {activeTest.sector}
            </span>
          </div>

          <h4 className="font-editorial text-2xl font-normal text-[#111110] leading-tight">
            {activeTest.title}
          </h4>

          <div className="text-[13.5px] text-[#2A2926] leading-relaxed">
            <RichText text={activeTest.context} />
          </div>

          <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-4 space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold">
              Restrições Reais &amp; Contexto Crítico
            </div>
            <ul className="space-y-1">
              {activeTest.constraints.map((c, i) => (
                <li key={i} className="text-xs text-[#3F3E3A] flex items-start gap-2">
                  <span className="text-[#C9A86A] font-bold">·</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Architectural Options */}
        <div className="space-y-2.5">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Qual a decisão arquitetural correta?
          </div>

          {activeTest.options.map((opt) => {
            const isPicked = chosenOptionId === opt.id;
            let cardClass =
              'bg-[#FAFAF8] hover:bg-white border-black/[0.08] hover:border-[#111110]/35 text-[#111110]';
            if (hasAnswered) {
              if (opt.isCorrect) {
                cardClass = 'bg-emerald-50/90 border-emerald-300 text-emerald-950';
              } else if (isPicked) {
                cardClass = 'bg-rose-50/90 border-rose-300 text-rose-950';
              } else {
                cardClass = 'bg-[#FAFAF8]/60 border-black/[0.06] text-[#63625C] opacity-80';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleChooseOption(opt.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${cardClass}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[13px] font-semibold leading-snug">
                      <span className="font-mono uppercase mr-2 opacity-70">{opt.id}.</span>
                      <RichText text={opt.label} />
                    </div>
                    <div className="text-xs opacity-80">{opt.summary}</div>
                  </div>
                  {hasAnswered && opt.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {hasAnswered && isPicked && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </div>

                {hasAnswered && (
                  <div className="mt-2.5 pt-2.5 border-t border-black/[0.08] text-xs leading-relaxed">
                    <RichText text={opt.whyResult} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Staff Debrief After Answering */}
        {hasAnswered && (
          <div className="atlas-lens-enter space-y-3 pt-2">
            <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/45 p-4 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#9A6E24] shrink-0 mt-0.5" />
              <div className="text-xs text-[#4A3712] leading-relaxed">
                <strong className="uppercase font-mono text-[10px] tracking-wider block mb-0.5">
                  O Mini-Pormenor Decisivo
                </strong>
                {activeTest.keyDetail}
              </div>
            </div>

            <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" />
              <div className="text-xs text-[#EDEBE4] leading-relaxed">
                <strong className="uppercase font-mono text-[10px] tracking-wider text-[#C9A86A] block mb-0.5">
                  Regra de Ouro Staff/Principal
                </strong>
                <RichText text={activeTest.staffTakeaway} inverted />
              </div>
            </div>

            <div className="flex justify-end">
              {activeIdx < REAL_WORLD_SOLUTION_TESTS.length - 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => i + 1)}
                  className="px-4 py-2 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                >
                  Próximo Caso de Mundo Real →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
