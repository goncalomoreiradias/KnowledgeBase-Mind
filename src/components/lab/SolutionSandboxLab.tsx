import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Flame,
  History,
  Play,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  SOLUTION_SANDBOX_CHALLENGES,
  type SandboxOption,
  type SolutionSandboxChallenge,
} from '../../data/solutionLabScenarios';
import { RichText } from '../common/RichText';

interface SavedLabReview {
  id: string;
  challengeId: string;
  challengeTitle: string;
  sector: string;
  createdAt: string;
  selections: Record<string, string>;
  stressTestId: string;
  score: number;
  verdict: string;
  rationale: string;
}

const STORAGE_KEY = 'mindatlas_lab_saved_reviews_v1';

function loadSavedReviews(): SavedLabReview[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReviewsToStorage(items: SavedLabReview[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota failures
  }
}

export const SolutionSandboxLab: React.FC = () => {
  const [challengeId, setChallengeId] = useState<string>(SOLUTION_SANDBOX_CHALLENGES[0].id);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [activeStressId, setActiveStressId] = useState<string>(
    SOLUTION_SANDBOX_CHALLENGES[0].stressTests[0].id
  );
  const [rationale, setRationale] = useState<string>('');
  const [reviewExecuted, setReviewExecuted] = useState<boolean>(false);
  const [savedReviews, setSavedReviews] = useState<SavedLabReview[]>(() => loadSavedReviews());
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  const challenge: SolutionSandboxChallenge = useMemo(
    () =>
      SOLUTION_SANDBOX_CHALLENGES.find((c) => c.id === challengeId) ??
      SOLUTION_SANDBOX_CHALLENGES[0],
    [challengeId]
  );

  const handleSelectChallenge = (nextId: string) => {
    const next = SOLUTION_SANDBOX_CHALLENGES.find((c) => c.id === nextId);
    setChallengeId(nextId);
    setSelections({});
    setActiveStressId(next?.stressTests[0]?.id ?? '');
    setRationale('');
    setReviewExecuted(false);
  };

  const selectedCount = challenge.slots.filter((slot) => Boolean(selections[slot.id])).length;
  const allSlotsChosen = selectedCount === challenge.slots.length;

  const activeStress =
    challenge.stressTests.find((st) => st.id === activeStressId) ?? challenge.stressTests[0];

  // Deterministic Staff Architecture Review Computation
  const reviewReport = useMemo(() => {
    const chosenDetails: { slotTitle: string; option: SandboxOption }[] = [];
    for (const slot of challenge.slots) {
      const optId = selections[slot.id];
      const opt = slot.options.find((o) => o.id === optId);
      if (opt) chosenDetails.push({ slotTitle: slot.title, option: opt });
    }

    const totalScore = chosenDetails.reduce((acc, item) => acc + item.option.score, 0);
    const stressFailures = chosenDetails.filter((item) =>
      item.option.breaksUnderStress?.includes(activeStress.id)
    );
    const strengths = chosenDetails.filter((item) => Boolean(item.option.strength));
    const risks = chosenDetails.filter((item) => Boolean(item.option.risk));

    const highLatencyCount = chosenDetails.filter((i) => i.option.latencyImpact === 'Alta').length;
    const highCostCount = chosenDetails.filter((i) => i.option.costImpact === 'Alto').length;

    let verdict: string;
    let verdictTone: 'emerald' | 'amber' | 'rose';
    if (totalScore >= 88 && stressFailures.length === 0) {
      verdict = 'Pronto para Produção (Aprovado Staff)';
      verdictTone = 'emerald';
    } else if (totalScore >= 60 && stressFailures.length <= 1) {
      verdict = 'Aprovado com Ressalvas (Ajustes Necessários)';
      verdictTone = 'amber';
    } else {
      verdict = 'Bloqueado em Design Review (Risco Crítico)';
      verdictTone = 'rose';
    }

    return {
      chosenDetails,
      totalScore,
      stressFailures,
      strengths,
      risks,
      highLatencyCount,
      highCostCount,
      verdict,
      verdictTone,
    };
  }, [challenge, selections, activeStress]);

  const handleSaveForLaterReview = () => {
    const entry: SavedLabReview = {
      id: `rev-${Date.now()}`,
      challengeId: challenge.id,
      challengeTitle: challenge.shortTitle,
      sector: challenge.sector,
      createdAt: new Date().toLocaleString('pt-PT', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      selections: { ...selections },
      stressTestId: activeStress.id,
      score: reviewReport.totalScore,
      verdict: reviewReport.verdict,
      rationale: rationale.trim(),
    };
    const next = [entry, ...savedReviews].slice(0, 12);
    setSavedReviews(next);
    saveReviewsToStorage(next);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2200);
  };

  const handleLoadSavedReview = (rev: SavedLabReview) => {
    setChallengeId(rev.challengeId);
    setSelections({ ...rev.selections });
    setActiveStressId(rev.stressTestId);
    setRationale(rev.rationale);
    setReviewExecuted(true);
  };

  const handleDeleteSavedReview = (id: string) => {
    const next = savedReviews.filter((r) => r.id !== id);
    setSavedReviews(next);
    saveReviewsToStorage(next);
  };

  const handleExportMarkdown = () => {
    const lines = [
      `# Parecer de Arquitetura (MindAtlas Lab) — ${challenge.title}`,
      `- **Setor:** ${challenge.sector}`,
      `- **Pontuação Staff:** ${reviewReport.totalScore}/100 · **Veredito:** ${reviewReport.verdict}`,
      `- **Stress-Test Simulado:** ${activeStress.label} — ${activeStress.scenario}`,
      '',
      '## Decisões Testadas',
      ...reviewReport.chosenDetails.map(
        (d) => `- **${d.slotTitle}:** ${d.option.label} (${d.option.score}/20)`
      ),
      '',
      rationale.trim() ? `## Justificação do Arquiteto\n${rationale.trim()}\n` : '',
      reviewReport.stressFailures.length > 0
        ? `## Falhas Críticas no Stress-Test\n${reviewReport.stressFailures
            .map((f) => `- **${f.slotTitle}:** ${f.option.stressFailureDetail ?? f.option.risk}`)
            .join('\n')}\n`
        : '## Stress-Test\n- Nenhuma falha crítica detetada sob este cenário de stress.\n',
      reviewReport.risks.length > 0
        ? `## Pontos a Melhorar (Recomendações Staff)\n${reviewReport.risks
            .map((r) => `- **${r.slotTitle}:** ${r.option.staffTip ?? r.option.risk}`)
            .join('\n')}`
        : '## Conclusão\nArquitetura sólida e alinhada com boas práticas de produção.',
    ];
    const blob = new Blob([lines.filter(Boolean).join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Parecer-Lab-${challenge.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Challenge Selector Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {SOLUTION_SANDBOX_CHALLENGES.map((c) => {
          const active = c.id === challenge.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectChallenge(c.id)}
              className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                  : 'bg-white text-[#4A4944] border-black/[0.09] hover:border-black/[0.25]'
              }`}
            >
              <span className={active ? 'text-[#C9A86A] mr-1.5 font-mono text-[10px]' : 'text-[#8C8A82] mr-1.5 font-mono text-[10px]'}>
                {c.sector.split(' ')[0]}
              </span>
              {c.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Challenge Brief & Constraints */}
      <div className="rounded-2xl bg-[#121211] text-[#FAFAF8] p-5 sm:p-6 border-l-2 border-[#C9A86A] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C9A86A]">
              Sandbox de Arquitetura · {challenge.sector}
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white mt-0.5">
              {challenge.title}
            </h3>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/10 text-[#EDEBE4] border border-white/15">
            {selectedCount}/{challenge.slots.length} decisões definidas
          </span>
        </div>

        <p className="text-xs sm:text-[13px] text-[#DFDDD5] leading-relaxed">{challenge.brief}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {challenge.constraints.map((c, idx) => (
            <div
              key={idx}
              className="text-[11.5px] text-[#EDEBE4] bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-2 flex items-start gap-2"
            >
              <span className="text-[#C9A86A] font-mono text-[10px] mt-0.5">0{idx + 1}</span>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Split: 5 Decision Slots (Left) + Stress-Test & Live Review Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Decision Builder */}
        <div className="lg:col-span-7 space-y-4">
          {challenge.slots.map((slot) => {
            const chosenId = selections[slot.id];
            return (
              <div
                key={slot.id}
                className="rounded-2xl bg-white border border-black/[0.08] p-4 sm:p-5 space-y-3"
              >
                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold">
                    {slot.title}
                  </div>
                  <h4 className="text-sm font-semibold text-[#111110] mt-0.5">{slot.question}</h4>
                </div>

                <div className="space-y-2">
                  {slot.options.map((opt) => {
                    const isPicked = chosenId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelections((prev) => ({ ...prev, [slot.id]: opt.id }));
                          setReviewExecuted(false);
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                            : 'bg-[#FAFAF8] hover:bg-white text-[#111110] border-black/[0.08] hover:border-black/[0.25]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-semibold leading-snug">
                            <RichText text={opt.label} inverted={isPicked} />
                          </div>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                              isPicked
                                ? 'bg-white/15 text-[#C9A86A]'
                                : 'bg-white border border-black/[0.08] text-[#63625C]'
                            }`}
                          >
                            Lat. {opt.latencyImpact} · Custo {opt.costImpact}
                          </span>
                        </div>
                        <div
                          className={`text-[11px] mt-1 ${
                            isPicked ? 'text-[#C8C5BC]' : 'text-[#63625C]'
                          }`}
                        >
                          {opt.techHint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Stress Test Runner, Notes & Automated Staff Review */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-black/[0.09] p-5 space-y-4 sticky top-4">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-rose-800 font-semibold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-rose-600" />
                Cenário de Stress-Test em Produção
              </div>
              <div className="space-y-1.5 mt-2">
                {challenge.stressTests.map((st) => {
                  const active = st.id === activeStress.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setActiveStressId(st.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-rose-50/90 border-rose-300 text-rose-950'
                          : 'bg-[#FAFAF8] border-black/[0.07] text-[#3F3E3A] hover:border-black/[0.2]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{st.label}</div>
                      <div className="text-[11px] opacity-85 mt-0.5 leading-snug">{st.scenario}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Architect Rationale Notes */}
            <div>
              <label className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] block mb-1.5">
                As Tuas Notas / Justificação (Opcional · fica guardado na revisão)
              </label>
              <textarea
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                rows={2}
                placeholder="Ex: Escolhi esta opção para evitar mexer no legado na Fase 1..."
                className="w-full rounded-xl bg-[#FAFAF8] border border-black/[0.09] focus:border-[#111110]/40 p-2.5 text-xs text-[#111110] outline-none resize-none"
              />
            </div>

            {/* Execute Review CTA */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!allSlotsChosen}
                onClick={() => setReviewExecuted(true)}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                  allSlotsChosen
                    ? 'bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] cursor-pointer shadow-xs'
                    : 'bg-black/[0.07] text-[#8C8A82] cursor-not-allowed'
                }`}
              >
                <Play className="w-3.5 h-3.5 text-[#C9A86A]" />
                {allSlotsChosen
                  ? 'Executar Revisão Staff & Stress-Test'
                  : `Escolhe todas as 5 decisões (${selectedCount}/5)`}
              </button>
              {selectedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelections({});
                    setReviewExecuted(false);
                  }}
                  className="p-3 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.05] border border-black/[0.08] text-[#63625C] cursor-pointer"
                  title="Limpar escolhas"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Staff Architecture Review Result */}
            {reviewExecuted && allSlotsChosen && (
              <div className="atlas-lens-enter pt-4 border-t border-black/[0.08] space-y-4">
                {/* Score & Verdict Banner */}
                <div
                  className={`rounded-2xl p-4 border ${
                    reviewReport.verdictTone === 'emerald'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : reviewReport.verdictTone === 'amber'
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] font-semibold">
                      Parecer do Design Review
                    </span>
                    <span className="font-mono text-lg font-bold tabular-nums">
                      {reviewReport.totalScore}/100
                    </span>
                  </div>
                  <div className="text-sm font-semibold mt-0.5">{reviewReport.verdict}</div>
                </div>

                {/* Stress-Test Breakdown */}
                {reviewReport.stressFailures.length > 0 ? (
                  <div className="rounded-xl bg-rose-50/75 border border-rose-200 p-3.5 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.13em] text-rose-800 font-semibold flex items-center gap-1.5">
                      <AlertOctagon className="w-3.5 h-3.5" />
                      Partiu no Stress-Test: {activeStress.label} ({reviewReport.stressFailures.length})
                    </div>
                    {reviewReport.stressFailures.map((f) => (
                      <div key={f.slotTitle} className="text-xs text-rose-950 leading-relaxed">
                        <strong>{f.slotTitle}:</strong>{' '}
                        <RichText text={f.option.stressFailureDetail ?? f.option.risk ?? ''} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-emerald-50/75 border border-emerald-200 p-3 flex items-center gap-2 text-xs text-emerald-900">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      A tua arquitetura sobreviveu intacta ao stress-test <strong>{activeStress.label}</strong>!
                    </span>
                  </div>
                )}

                {/* Specific Risks & Staff Tips */}
                {reviewReport.risks.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.13em] text-[#7D5B1C] font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Correções Recomendadas ({reviewReport.risks.length})
                    </div>
                    {reviewReport.risks.map((r) => (
                      <div
                        key={r.slotTitle}
                        className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/35 p-3 space-y-1 text-xs"
                      >
                        <div className="font-semibold text-[#111110]">{r.slotTitle}</div>
                        <div className="text-[#4A3B22]">
                          <RichText text={r.option.risk ?? ''} />
                        </div>
                        {r.option.staffTip && (
                          <div className="text-[#0F6B4E] font-medium">
                            → <RichText text={r.option.staffTip} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Strengths */}
                {reviewReport.strengths.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.13em] text-emerald-800 font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Decisões Sólidas ({reviewReport.strengths.length})
                    </div>
                    {reviewReport.strengths.map((s) => (
                      <div key={s.slotTitle} className="text-[11.5px] text-[#2A2926] flex items-start gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span>
                        <span>
                          <strong>{s.slotTitle}:</strong>{' '}
                          <RichText text={s.option.strength ?? ''} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Save & Export Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleSaveForLaterReview}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                  >
                    {savedFeedback ? (
                      <>
                        <ClipboardCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Guardado!
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5 text-[#C9A86A]" />
                        Guardar p/ Rever
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportMarkdown}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.04] border border-black/[0.1] text-[#111110] text-xs font-medium cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#63625C]" />
                    Exportar Parecer .md
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Saved Reviews History (for later review & iteration comparison!) */}
          {savedReviews.length > 0 && (
            <div className="rounded-2xl bg-white border border-black/[0.08] p-4 space-y-2.5">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] font-semibold flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-[#C9A86A]" />
                Soluções Guardadas para Revisão ({savedReviews.length})
              </div>
              <div className="space-y-1.5 max-h-[240px] overflow-y-auto">
                {savedReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-2.5 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadSavedReview(rev)}
                      className="text-left min-w-0 flex-1 cursor-pointer group"
                    >
                      <div className="text-xs font-semibold text-[#111110] truncate group-hover:underline">
                        {rev.challengeTitle} · <span className="font-mono">{rev.score}/100</span>
                      </div>
                      <div className="text-[10.5px] text-[#63625C] truncate">
                        {rev.createdAt} · {rev.verdict}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSavedReview(rev.id)}
                      className="p-1.5 rounded-lg text-[#8C8A82] hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                      title="Apagar revisão"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
