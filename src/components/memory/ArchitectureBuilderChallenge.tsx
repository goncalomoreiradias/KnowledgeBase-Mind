import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  GripVertical,
  HelpCircle,
  Link2,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  ARCHITECTURE_CHALLENGES,
  type ArchitectureChallenge,
  type ChallengeCard,
} from '../../data/architectureChallenges';
import { useLearningState } from '../../hooks/useLearningState';
import { ConceptIcon } from '../icons/ConceptIcon';

interface ArchitectureBuilderChallengeProps {
  onSelectConcept: (conceptId: string) => void;
  onOpenBlueprint: (blueprintId: string) => void;
}

/** Deterministic shuffle per challenge id + attempt seed so deck order isn't predictable */
function shuffleCards(cards: ChallengeCard[], seed: number): ChallengeCard[] {
  const arr = [...cards];
  let s = seed + 17;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const ArchitectureBuilderChallenge: React.FC<ArchitectureBuilderChallengeProps> = ({
  onSelectConcept,
  onOpenBlueprint,
}) => {
  const {
    state: learningState,
    setConceptMastery,
    setManyConceptsMastered,
    recordScenarioResult,
  } = useLearningState();

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [attemptSeed, setAttemptSeed] = useState(1);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [selectedLinkId, setSelectedLinkId] = useState<string | null>(null);
  const [activeSlotId, setActiveSlotId] = useState<string>('s1');
  const [dragOverSlotId, setDragOverSlotId] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastXpAwarded, setLastXpAwarded] = useState<number>(0);
  const [markedMasteredFeedback, setMarkedMasteredFeedback] = useState(false);

  const challenge: ArchitectureChallenge = ARCHITECTURE_CHALLENGES[challengeIdx];

  const shuffledDeck = useMemo(
    () => shuffleCards(challenge.deck, challengeIdx * 31 + attemptSeed),
    [challenge, challengeIdx, attemptSeed]
  );

  const cardById = useMemo(() => {
    const map = new Map<string, ChallengeCard>();
    for (const c of challenge.deck) map.set(c.id, c);
    return map;
  }, [challenge]);

  const allSlotsFilled = challenge.slots.every((s) => Boolean(placements[s.id]));
  const canValidate = allSlotsFilled && selectedLinkId !== null && !submitted;

  const resetChallengeState = (nextIdx: number, bumpSeed = false) => {
    setChallengeIdx(nextIdx);
    if (bumpSeed) setAttemptSeed((n) => n + 1);
    setPlacements({});
    setSelectedLinkId(null);
    setActiveSlotId('s1');
    setDragOverSlotId(null);
    setRevealedHints({});
    setSubmitted(false);
    setLastXpAwarded(0);
    setMarkedMasteredFeedback(false);
  };

  const findNextEmptySlot = (nextPlacements: Record<string, string>): string => {
    const empty = challenge.slots.find((s) => !nextPlacements[s.id]);
    return empty ? empty.id : challenge.slots[challenge.slots.length - 1].id;
  };

  const assignCardToSlot = (slotId: string, cardId: string) => {
    if (submitted) return;
    setPlacements((prev) => {
      const next = { ...prev };
      // If card was already in another slot, remove it from there first
      for (const [k, v] of Object.entries(next)) {
        if (v === cardId) delete next[k];
      }
      next[slotId] = cardId;
      setActiveSlotId(findNextEmptySlot(next));
      return next;
    });
  };

  const clearSlot = (slotId: string) => {
    if (submitted) return;
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    setActiveSlotId(slotId);
  };

  const handleCardClick = (cardId: string) => {
    if (submitted) return;
    // If already placed, remove from its slot
    const existingSlot = Object.entries(placements).find(([, v]) => v === cardId)?.[0];
    if (existingSlot) {
      clearSlot(existingSlot);
      return;
    }
    const targetSlot =
      activeSlotId && !placements[activeSlotId]
        ? activeSlotId
        : findNextEmptySlot(placements);
    assignCardToSlot(targetSlot, cardId);
  };

  const evaluation = useMemo(() => {
    if (!submitted) return null;
    const slotResults = challenge.slots.map((slot) => {
      const placedId = placements[slot.id];
      const placedCard = placedId ? cardById.get(placedId) : undefined;
      const correctCard = cardById.get(slot.correctCardId)!;
      const isCorrect = placedId === slot.correctCardId;
      return { slot, placedCard, correctCard, isCorrect };
    });

    const chosenLink = challenge.linkDecision.options.find((o) => o.id === selectedLinkId);
    const correctLink = challenge.linkDecision.options.find((o) => o.isCorrect)!;
    const linkCorrect = Boolean(chosenLink?.isCorrect);

    const correctCount =
      slotResults.filter((r) => r.isCorrect).length + (linkCorrect ? 1 : 0);
    const totalCount = challenge.slots.length + 1;
    const scorePct = Math.round((correctCount / totalCount) * 100);

    return {
      slotResults,
      chosenLink,
      correctLink,
      linkCorrect,
      correctCount,
      totalCount,
      scorePct,
    };
  }, [submitted, challenge, placements, selectedLinkId, cardById]);

  const handleValidate = () => {
    if (!canValidate) return;
    let correctPts = 0;
    for (const slot of challenge.slots) {
      const isRight = placements[slot.id] === slot.correctCardId;
      if (isRight) {
        correctPts++;
      } else {
        const expectedCard = cardById.get(slot.correctCardId);
        if (expectedCard?.conceptId) {
          setConceptMastery(expectedCard.conceptId, 'review');
        }
      }
    }
    const chosenLink = challenge.linkDecision.options.find((o) => o.id === selectedLinkId);
    if (chosenLink?.isCorrect) correctPts++;

    const totalPts = challenge.slots.length + 1;
    const pct = Math.round((correctPts / totalPts) * 100);
    const hintsUsed = Object.values(revealedHints).filter(Boolean).length;
    const perfectBonus = pct === 100 && hintsUsed === 0 ? 40 : pct === 100 ? 20 : 0;
    const xpEarned = correctPts * 25 + perfectBonus;

    setLastXpAwarded(xpEarned);
    setSubmitted(true);
    recordScenarioResult(challenge.id, pct, correctPts, totalPts, xpEarned);
  };

  const completedCount = Object.values(learningState.scenarioResults).filter(
    (r) => r.bestScore >= 75
  ).length;

  return (
    <div className="space-y-6">
      {/* 1. Scenario Selector Strip (PAR-01 .. PAR-10) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
          <span>Escolhe o Pedido de Parecer ({ARCHITECTURE_CHALLENGES.length} cenários)</span>
          <span className="text-[#111110]">
            Aprovados: {completedCount}/{ARCHITECTURE_CHALLENGES.length}
          </span>
        </div>

        <div className="flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-1">
          {ARCHITECTURE_CHALLENGES.map((ch, idx) => {
            const isActive = idx === challengeIdx;
            const prev = learningState.scenarioResults[ch.id];
            const passed = (prev?.bestScore ?? 0) >= 75;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => resetChallengeState(idx)}
                className={`shrink-0 w-52 text-left p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-[0_8px_24px_-10px_rgba(17,17,16,0.35)]'
                    : 'bg-white hover:bg-[#FAFAF8] text-[#111110] border-black/[0.08] hover:border-black/[0.2]'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 font-mono text-[10px] mb-1">
                  <span className={isActive ? 'text-[#C9A86A]' : 'text-[#8C8A82]'}>
                    {ch.code} · {ch.difficulty}
                  </span>
                  {prev && (
                    <span
                      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9.5px] ${
                        passed
                          ? isActive
                            ? 'bg-[#C9A86A]/20 text-[#C9A86A]'
                            : 'bg-[#121211] text-[#C9A86A]'
                          : isActive
                          ? 'bg-white/10 text-white/75'
                          : 'bg-black/[0.06] text-[#63625C]'
                      }`}
                    >
                      {passed && <Check className="w-2.5 h-2.5" />}
                      {prev.bestScore}%
                    </span>
                  )}
                </div>
                <div
                  className={`text-xs font-semibold leading-snug line-clamp-2 ${
                    isActive ? 'text-[#FAFAF8]' : 'text-[#111110]'
                  }`}
                >
                  {ch.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Premise / Pedido de Parecer Card */}
      <div className="rounded-2xl bg-white border border-black/[0.09] shadow-[0_6px_28px_-14px_rgba(17,17,16,0.08)] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-black/[0.07] bg-[#FAFAF8]/70 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em]">
              <span className="text-[#111110] font-semibold">{challenge.code}</span>
              <span className="text-[#D4D1C7]">·</span>
              <span className="text-[#63625C]">{challenge.sector}</span>
              <span className="text-[#D4D1C7]">·</span>
              <span className="text-[#8C8A82]">{challenge.difficulty}</span>
              <span className="text-[#D4D1C7]">·</span>
              <span className="text-[#8C8A82]">~{challenge.estimatedTime}</span>
            </div>

            <button
              type="button"
              onClick={() => resetChallengeState(challengeIdx, true)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar diagrama
            </button>
          </div>

          <h3 className="font-editorial text-xl sm:text-[26px] text-[#111110] font-normal leading-tight">
            {challenge.title}
          </h3>

          <p className="text-[13.5px] text-[#3F3E3A] leading-[1.65]">{challenge.premise}</p>

          {/* Mandatory NFR Constraints */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
              Premissas Obrigatórias
            </span>
            {challenge.constraints.map((c) => (
              <span
                key={c}
                className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white border border-black/[0.09] text-[#111110]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* 3. DRAW.IO-STYLE VISUAL ARCHITECTURE BOARD */}
        <div
          className="p-4 sm:p-6 border-b border-black/[0.08]"
          style={{
            backgroundColor: '#FAFAF8',
            backgroundImage: 'radial-gradient(#D4D1C7 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C]">
              Diagrama de Solução · Arrasta cartões para os blocos ou clica num bloco + cartão
            </div>
            <div className="text-[11px] font-mono text-[#8C8A82]">
              {Object.keys(placements).length}/3 blocos · {selectedLinkId ? '1/1' : '0/1'} ligação
            </div>
          </div>

          {/* Responsive Pipeline: Vertical on Mobile (< lg), Horizontal Draw.io Flow on Desktop (lg+) */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            {/* Fixed Start Anchor */}
            <div className="lg:w-40 shrink-0 rounded-xl bg-[#121211] text-[#FAFAF8] p-3.5 border border-black/20 shadow-xs">
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#C9A86A]">
                  ORIGEM
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-[#EDEBE4]">
                  {challenge.startAnchor.paradigm}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ConceptIcon
                  name={challenge.startAnchor.icon}
                  className="w-4 h-4 text-[#C9A86A] shrink-0"
                />
                <div className="text-xs font-semibold leading-tight">
                  {challenge.startAnchor.title}
                </div>
              </div>
              <div className="text-[10.5px] text-[#A8A69E] mt-1 leading-snug">
                {challenge.startAnchor.subtitle}
              </div>
            </div>

            {/* Arrow 0 */}
            <div className="flex items-center justify-center shrink-0 text-[#8C8A82]">
              <ArrowDown className="w-4 h-4 lg:hidden" />
              <ArrowRight className="w-4 h-4 hidden lg:block" />
            </div>

            {/* 3 Interactive Architecture Slots */}
            {challenge.slots.map((slot, idx) => {
              const placedId = placements[slot.id];
              const placedCard = placedId ? cardById.get(placedId) : undefined;
              const isSelectedTarget = !submitted && activeSlotId === slot.id;
              const isDragOver = !submitted && dragOverSlotId === slot.id;
              const evalSlot = evaluation?.slotResults[idx];
              const isLinkArrowHere = challenge.linkDecision.afterSlotIndex === idx + 1;

              let borderClass =
                'border-dashed border-black/[0.22] bg-white/85 hover:border-[#111110]/50';
              if (submitted && evalSlot) {
                borderClass = evalSlot.isCorrect
                  ? 'border-solid border-[#111110] bg-white ring-2 ring-[#C9A86A]/40'
                  : 'border-solid border-rose-400 bg-rose-50/40 ring-2 ring-rose-200/60';
              } else if (isDragOver) {
                borderClass =
                  'border-solid border-[#C9A86A] bg-[#FBF8F1] ring-4 ring-[#C9A86A]/25 scale-[1.01]';
              } else if (isSelectedTarget) {
                borderClass =
                  'border-solid border-[#111110] bg-white ring-4 ring-black/[0.07] shadow-sm';
              } else if (placedCard) {
                borderClass = 'border-solid border-black/[0.18] bg-white shadow-xs';
              }

              return (
                <React.Fragment key={slot.id}>
                  <div
                    onClick={() => {
                      if (!submitted) setActiveSlotId(slot.id);
                    }}
                    onDragOver={(e) => {
                      if (submitted) return;
                      e.preventDefault();
                      setDragOverSlotId(slot.id);
                    }}
                    onDragLeave={() => setDragOverSlotId(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOverSlotId(null);
                      const cardId = e.dataTransfer.getData('text/plain');
                      if (cardId) assignCardToSlot(slot.id, cardId);
                    }}
                    className={`flex-1 min-w-0 rounded-xl border-2 p-3.5 transition-all duration-200 flex flex-col justify-between gap-2.5 min-h-[138px] ${
                      submitted ? '' : 'cursor-pointer'
                    } ${borderClass}`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#63625C] font-semibold">
                          {slot.roleLabel}
                        </span>
                        {!submitted && !placedCard && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRevealedHints((prev) => ({
                                ...prev,
                                [slot.id]: !prev[slot.id],
                              }));
                            }}
                            className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[#8C8A82] hover:text-[#111110] cursor-pointer"
                            title="Mostrar dica de arquiteto"
                          >
                            <HelpCircle className="w-3 h-3" />
                            Dica
                          </button>
                        )}
                        {!submitted && placedCard && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearSlot(slot.id);
                            }}
                            className="p-0.5 rounded text-[#8C8A82] hover:text-rose-600 cursor-pointer"
                            title="Remover cartão deste bloco"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {submitted && evalSlot && (
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                              evalSlot.isCorrect
                                ? 'bg-[#121211] text-[#C9A86A]'
                                : 'bg-rose-600 text-white'
                            }`}
                          >
                            {evalSlot.isCorrect ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <X className="w-3 h-3" />
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-[#63625C] leading-snug">{slot.requirement}</p>
                    </div>

                    {placedCard ? (
                      <div className="rounded-lg bg-[#FAFAF8] border border-black/[0.08] p-2.5 flex items-center gap-2">
                        <div className="w-7 h-7 rounded-md bg-[#121211] text-[#C9A86A] flex items-center justify-center shrink-0">
                          <ConceptIcon name={placedCard.icon} className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#111110] leading-tight truncate">
                            {placedCard.label}
                          </div>
                          <div className="text-[10px] font-mono text-[#8C8A82] truncate">
                            {placedCard.category}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-lg bg-black/[0.025] border border-dashed border-black/[0.1] px-2.5 py-2 text-center text-[11px] text-[#8C8A82]">
                        {isSelectedTarget
                          ? 'Selecionado — clica num cartão abaixo'
                          : 'Arrasta ou clica para preencher'}
                      </div>
                    )}

                    {revealedHints[slot.id] && !submitted && (
                      <div className="text-[10.5px] text-[#7D5B1C] bg-[#FBF8F1] border border-[#C9A86A]/35 rounded-lg px-2.5 py-1.5 leading-snug">
                        <strong>Dica:</strong> {slot.hint}
                      </div>
                    )}
                  </div>

                  {/* Connector arrow between blocks */}
                  <div className="flex items-center justify-center shrink-0">
                    {isLinkArrowHere ? (
                      <div
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10px] font-mono ${
                          selectedLinkId
                            ? 'bg-[#121211] text-[#C9A86A] border-[#121211]'
                            : 'bg-[#FBF8F1] text-[#7D5B1C] border-[#C9A86A]/50'
                        }`}
                        title="Ligação configurável abaixo"
                      >
                        <Link2 className="w-3 h-3" />
                        <span className="lg:hidden">Protocolo</span>
                      </div>
                    ) : (
                      <span className="text-[#8C8A82]">
                        <ArrowDown className="w-4 h-4 lg:hidden" />
                        <ArrowRight className="w-4 h-4 hidden lg:block" />
                      </span>
                    )}
                  </div>
                </React.Fragment>
              );
            })}

            {/* Fixed End Anchor */}
            <div className="lg:w-40 shrink-0 rounded-xl bg-[#121211] text-[#FAFAF8] p-3.5 border border-black/20 shadow-xs">
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#C9A86A]">
                  DESTINO
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-[#EDEBE4]">
                  {challenge.endAnchor.paradigm}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ConceptIcon
                  name={challenge.endAnchor.icon}
                  className="w-4 h-4 text-[#C9A86A] shrink-0"
                />
                <div className="text-xs font-semibold leading-tight">
                  {challenge.endAnchor.title}
                </div>
              </div>
              <div className="text-[10.5px] text-[#A8A69E] mt-1 leading-snug">
                {challenge.endAnchor.subtitle}
              </div>
            </div>
          </div>

          {/* 4. Interactive Arrow Protocol / Integration Mechanism Selector */}
          <div className="mt-5 rounded-xl bg-white border border-black/[0.09] p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#7D5B1C]">
              <Link2 className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Decisão na Seta de Ligação</span>
            </div>
            <p className="text-[13px] font-medium text-[#111110]">
              {challenge.linkDecision.question}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {challenge.linkDecision.options.map((opt) => {
                const isSelected = selectedLinkId === opt.id;
                let style =
                  'bg-[#FAFAF8] hover:bg-black/[0.04] border-black/[0.09] text-[#111110]';
                if (submitted) {
                  if (opt.isCorrect) {
                    style = 'bg-[#121211] border-[#121211] text-[#FAFAF8]';
                  } else if (isSelected) {
                    style = 'bg-rose-50 border-rose-300 text-rose-900';
                  } else {
                    style = 'bg-[#FAFAF8] border-black/[0.06] text-[#8C8A82] opacity-60';
                  }
                } else if (isSelected) {
                  style = 'bg-[#121211] border-[#121211] text-[#FAFAF8] shadow-xs';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedLinkId(opt.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between gap-2 ${style} ${
                      submitted ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="leading-snug">{opt.label}</span>
                    {submitted && opt.isCorrect && (
                      <Check className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                    )}
                    {!submitted && isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#C9A86A] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. CURATED ARCHITECTURE CARD DECK (Before Submit) OR PRINCIPAL ARCHITECT REVIEW (After Submit) */}
        {!submitted ? (
          <div className="p-5 sm:p-6 space-y-4 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Deck de Blocos Disponíveis (3 corretos + 3 armadilhas reais)
                </div>
                <p className="text-xs text-[#63625C] mt-0.5">
                  Arrasta um cartão para um bloco do diagrama ou clica diretamente para preencher o
                  bloco selecionado.
                </p>
              </div>
              <button
                type="button"
                disabled={!canValidate}
                onClick={handleValidate}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  canValidate
                    ? 'bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] shadow-sm cursor-pointer'
                    : 'bg-black/[0.06] text-[#9A9890] cursor-not-allowed'
                }`}
              >
                <Check className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Validar Parecer</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {shuffledDeck.map((card) => {
                const placedSlotEntry = Object.entries(placements).find(
                  ([, v]) => v === card.id
                );
                const isPlaced = Boolean(placedSlotEntry);
                const placedStepNum = placedSlotEntry
                  ? challenge.slots.find((s) => s.id === placedSlotEntry[0])?.stepNumber
                  : null;

                return (
                  <div
                    key={card.id}
                    draggable={!isPlaced}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', card.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onClick={() => handleCardClick(card.id)}
                    className={`group rounded-xl border p-3.5 transition-all duration-200 select-none cursor-pointer flex items-start gap-3 ${
                      isPlaced
                        ? 'bg-[#FAFAF8] border-black/[0.07] opacity-55'
                        : 'bg-white border-black/[0.1] hover:border-[#111110]/45 hover:shadow-[0_8px_22px_-10px_rgba(17,17,16,0.14)] active:scale-[0.99]'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#FAFAF8] border border-black/[0.08] text-[#111110] flex items-center justify-center shrink-0">
                      <ConceptIcon name={card.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#8C8A82]">
                          {card.category}
                        </span>
                        {isPlaced ? (
                          <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-[#121211] text-[#C9A86A]">
                            Passo {placedStepNum}
                          </span>
                        ) : (
                          <GripVertical className="w-3.5 h-3.5 text-black/20 group-hover:text-black/45 hidden sm:block" />
                        )}
                      </div>
                      <div className="text-[13px] font-semibold text-[#111110] leading-snug mt-0.5">
                        {card.label}
                      </div>
                      <p className="text-[11.5px] text-[#63625C] leading-snug mt-0.5">
                        {card.oneLiner}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : evaluation ? (
          /* PRINCIPAL ARCHITECT REVIEW REPORT */
          <div className="atlas-fade p-5 sm:p-6 space-y-5 bg-white">
            {/* Score Header */}
            <div className="rounded-2xl bg-[#121211] text-[#FAFAF8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-[#C9A86A]">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#C9A86A]">
                  <span>Avaliação de Arquiteto Principal</span>
                  <span>·</span>
                  <span>+{lastXpAwarded} XP</span>
                </div>
                <h4 className="font-editorial text-2xl sm:text-[26px] font-normal text-[#FAFAF8]">
                  {evaluation.scorePct === 100
                    ? 'Parecer Aprovado com Distinção (100%)'
                    : evaluation.scorePct >= 75
                    ? `Parecer Sólido (${evaluation.scorePct}%) — Pequeno ajuste recomendado`
                    : `Parecer com Riscos em Produção (${evaluation.scorePct}%)`}
                </h4>
                <p className="text-xs text-[#A8A69E]">
                  Acertaste {evaluation.correctCount} em {evaluation.totalCount} decisões
                  arquiteturais. Qualquer conceito falhado foi automaticamente marcado como "A
                  rever".
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {evaluation.scorePct >= 75 && (
                  <button
                    type="button"
                    onClick={() => {
                      setManyConceptsMastered(challenge.linkedConceptIds);
                      setMarkedMasteredFeedback(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C9A86A] hover:bg-[#D7B97E] text-[#111110] text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    {markedMasteredFeedback
                      ? 'Conceitos marcados como Dominados!'
                      : 'Marcar conceitos como Dominados'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => resetChallengeState(challengeIdx, true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-[#FAFAF8] text-xs font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Repetir
                </button>
                <button
                  type="button"
                  onClick={() =>
                    resetChallengeState((challengeIdx + 1) % ARCHITECTURE_CHALLENGES.length)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAFAF8] hover:bg-white text-[#111110] text-xs font-semibold cursor-pointer"
                >
                  <span>Próximo Parecer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual Side-by-Side Flow Comparator (when score < 100%) */}
            {evaluation.scorePct < 100 && (
              <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.09] p-4 sm:p-5 space-y-3.5">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold">
                  Comparador Visual · A Tua Solução vs Solução Ideal de Referência
                </div>

                {/* Row 1: User's Solution */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82]">
                    A tua montagem
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    {evaluation.slotResults.map(({ slot, placedCard, isCorrect }, i) => (
                      <React.Fragment key={`mine-${slot.id}`}>
                        <div
                          className={`flex-1 rounded-xl border px-3 py-2 text-xs flex items-center justify-between gap-2 ${
                            isCorrect
                              ? 'bg-white border-black/[0.12] text-[#111110]'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                          }`}
                        >
                          <span className="font-medium truncate">
                            {i + 1}. {placedCard?.label ?? '—'}
                          </span>
                          {isCorrect ? (
                            <Check className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                          ) : (
                            <X className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          )}
                        </div>
                        {i < evaluation.slotResults.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-black/25 hidden sm:block shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Row 2: Ideal Reference Solution */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#111110]">
                    Arquitetura Ideal de Referência
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    {evaluation.slotResults.map(({ slot, correctCard }, i) => (
                      <React.Fragment key={`ideal-${slot.id}`}>
                        <div className="flex-1 rounded-xl bg-[#121211] text-[#FAFAF8] border border-[#121211] px-3 py-2 text-xs flex items-center justify-between gap-2">
                          <span className="font-medium truncate">
                            {i + 1}. {correctCard.label}
                          </span>
                          <Check className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                        </div>
                        {i < evaluation.slotResults.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-[#C9A86A] hidden sm:block shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step-by-Step Architectural Critique */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {evaluation.slotResults.map(({ slot, placedCard, correctCard, isCorrect }) => (
                <div
                  key={slot.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isCorrect
                      ? 'bg-[#FAFAF8] border-black/[0.08]'
                      : 'bg-rose-50/50 border-rose-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#63625C]">
                      {slot.roleLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                        isCorrect
                          ? 'bg-[#121211] text-[#C9A86A]'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {isCorrect ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {isCorrect ? 'Correto' : 'Ajustar'}
                    </span>
                  </div>

                  {isCorrect ? (
                    <p className="text-xs text-[#2A2926] leading-relaxed">{slot.successNote}</p>
                  ) : (
                    <div className="space-y-1.5 text-xs leading-relaxed">
                      <p className="text-rose-900">
                        <strong>Escolheste "{placedCard?.label}":</strong> {placedCard?.critique}
                      </p>
                      <p className="text-[#111110] bg-white rounded-lg p-2.5 border border-black/[0.08]">
                        <strong>Solução ideal: {correctCard.label}</strong> — {slot.successNote}
                      </p>
                    </div>
                  )}

                  {correctCard.conceptId && (
                    <button
                      type="button"
                      onClick={() => onSelectConcept(correctCard.conceptId!)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#63625C] hover:text-[#111110] underline underline-offset-4 cursor-pointer"
                    >
                      Rever conceito "{correctCard.label}" no Atlas
                    </button>
                  )}
                </div>
              ))}

              {/* Link Decision Critique */}
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  evaluation.linkCorrect
                    ? 'bg-[#FAFAF8] border-black/[0.08]'
                    : 'bg-rose-50/50 border-rose-200/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#63625C]">
                    Ligação / Protocolo
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                      evaluation.linkCorrect
                        ? 'bg-[#121211] text-[#C9A86A]'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {evaluation.linkCorrect ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {evaluation.linkCorrect ? 'Correto' : 'Ajustar'}
                  </span>
                </div>

                {evaluation.linkCorrect ? (
                  <p className="text-xs text-[#2A2926] leading-relaxed">
                    {evaluation.chosenLink?.feedback}
                  </p>
                ) : (
                  <div className="space-y-1.5 text-xs leading-relaxed">
                    <p className="text-rose-900">
                      <strong>Escolheste "{evaluation.chosenLink?.label}":</strong>{' '}
                      {evaluation.chosenLink?.feedback}
                    </p>
                    <p className="text-[#111110] bg-white rounded-lg p-2.5 border border-black/[0.08]">
                      <strong>Ligação ideal: {evaluation.correctLink.label}</strong> —{' '}
                      {evaluation.correctLink.feedback}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Deepen into Official Blueprint */}
            <div className="pt-2 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#63625C]">
                Queres ver a arquitetura de referência completa com vendors, custos e ADR?
              </span>
              <button
                type="button"
                onClick={() => onOpenBlueprint(challenge.linkedBlueprintId)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.04] border border-black/[0.12] text-xs font-medium text-[#111110] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Abrir Blueprint de Referência</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
