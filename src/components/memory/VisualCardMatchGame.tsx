import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, knowledgeGraph } from '../../data';
import { useLearningState } from '../../hooks/useLearningState';
import type { ConceptIconName } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';

type MatchDeck = 'concepts-mixed' | 'integration-data' | 'cloud-sec-ai' | 'acronyms';

interface MatchPair {
  id: string;
  conceptId?: string;
  leftTitle: string;
  leftTag: string;
  rightLabel: string;
  rightSub: string;
  icon: ConceptIconName;
}

interface VisualCardMatchGameProps {
  onSelectConcept: (conceptId: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRoundPairs(deck: MatchDeck): MatchPair[] {
  if (deck === 'acronyms') {
    const picked = shuffle(ACRONYMS).slice(0, 4);
    return picked.map((ac) => ({
      id: `ac-${ac.acronym}`,
      conceptId: ac.conceptId,
      leftTitle: ac.meaningPt,
      leftTag: ac.category,
      rightLabel: ac.acronym,
      rightSub: ac.fullNameEn,
      icon: 'book-open',
    }));
  }

  let pool = ALL_CONCEPTS;
  if (deck === 'integration-data') {
    pool = ALL_CONCEPTS.filter(
      (c) =>
        c.domainId === 'integration-messaging' ||
        c.domainId === 'databases' ||
        c.domainId === 'data-architecture'
    );
  } else if (deck === 'cloud-sec-ai') {
    pool = ALL_CONCEPTS.filter(
      (c) =>
        c.domainId === 'cloud-models' ||
        c.domainId === 'security-ai' ||
        c.domainId === 'ai-ecosystem' ||
        c.domainId === 'infra-compute'
    );
  }

  const picked = shuffle(pool).slice(0, 4);
  return picked.map((c) => {
    const domain = knowledgeGraph.getDomain(c.domainId);
    return {
      id: c.id,
      conceptId: c.id,
      leftTitle: c.oneLiner,
      leftTag: domain?.shortName ?? 'IT',
      rightLabel: c.shortName,
      rightSub: c.paradigm,
      icon: c.icon,
    };
  });
}

const MATCH_DECKS: { id: MatchDeck; label: string }[] = [
  { id: 'concepts-mixed', label: 'Todos os Conceitos' },
  { id: 'integration-data', label: 'Integração & Dados' },
  { id: 'cloud-sec-ai', label: 'Cloud, Segurança & IA' },
  { id: 'acronyms', label: 'Siglas SA (147)' },
];

export const VisualCardMatchGame: React.FC<VisualCardMatchGameProps> = ({
  onSelectConcept,
}) => {
  const { setConceptMastery, recordSessionResult } = useLearningState();

  const [deck, setDeck] = useState<MatchDeck>('concepts-mixed');
  const [roundNum, setRoundNum] = useState(1);
  const [pairs, setPairs] = useState<MatchPair[]>(() => buildRoundPairs('concepts-mixed'));
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<{ left: string; right: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [lastXp, setLastXp] = useState<number>(0);

  const rightColumn = useMemo(() => shuffle(pairs), [pairs]);

  const startNewRound = (nextDeck: MatchDeck = deck) => {
    setDeck(nextDeck);
    setPairs(buildRoundPairs(nextDeck));
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setMistakes(0);
    setLastXp(0);
    setRoundNum((n) => n + 1);
  };

  const handleRightClick = (rightPair: MatchPair) => {
    if (!selectedLeftId || matchedIds.includes(rightPair.id)) return;

    if (selectedLeftId === rightPair.id) {
      const nextMatched = [...matchedIds, rightPair.id];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setWrongFlash(null);

      if (nextMatched.length === pairs.length) {
        const bonus = mistakes === 0 ? 30 : 10;
        const xp = pairs.length * 15 + bonus;
        setLastXp(xp);
        recordSessionResult(pairs.length, pairs.length + mistakes, bonus);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash({ left: selectedLeftId, right: rightPair.id });
      const missedPair = pairs.find((p) => p.id === selectedLeftId);
      if (missedPair?.conceptId) {
        setConceptMastery(missedPair.conceptId, 'review');
      }
      setTimeout(() => {
        setWrongFlash(null);
      }, 650);
    }
  };

  const isComplete = matchedIds.length === pairs.length;

  return (
    <div className="rounded-2xl bg-white border border-black/[0.09] shadow-[0_6px_28px_-14px_rgba(17,17,16,0.08)] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
        <div>
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Associação Visual · Ronda {roundNum}
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl text-[#111110] font-normal mt-0.5">
            Liga cada cenário ao cartão de arquitetura certo
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {MATCH_DECKS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => startNewRound(d.id)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                deck === d.id
                  ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                  : 'bg-[#FAFAF8] hover:bg-black/[0.04] text-[#4A4944] border-black/[0.08]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {isComplete ? (
        <div className="atlas-fade rounded-2xl bg-[#121211] text-[#FAFAF8] p-6 text-center space-y-4 border-l-2 border-[#C9A86A]">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#C9A86A]">
            Ronda Concluída · +{lastXp} XP
          </div>
          <h4 className="font-editorial text-2xl sm:text-3xl font-normal">
            {mistakes === 0
              ? 'Perfeito! 4 em 4 sem nenhum erro.'
              : `4 pares ligados (${mistakes} ${mistakes === 1 ? 'tentativa falhada' : 'tentativas falhadas'}).`}
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {pairs.map((p) =>
              p.conceptId ? (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectConcept(p.conceptId!)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#EDEBE4] cursor-pointer"
                >
                  Rever {p.rightLabel}
                </button>
              ) : null
            )}
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => startNewRound(deck)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAFAF8] hover:bg-white text-[#111110] text-xs font-semibold cursor-pointer"
            >
              <span>Próxima Ronda 4×4</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#8C8A82]">
            <span>
              1. Seleciona uma descrição à esquerda · 2. Clica no cartão correspondente à direita
            </span>
            <span className="shrink-0 text-[#111110]">
              {matchedIds.length}/4 ligados · {mistakes} erros
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column: Definitions / Problems */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                Papel / Definição
              </div>
              {pairs.map((p) => {
                const isMatched = matchedIds.includes(p.id);
                const isSelected = selectedLeftId === p.id;
                const isWrong = wrongFlash?.left === p.id;

                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => setSelectedLeftId(isSelected ? null : p.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 ${
                      isMatched
                        ? 'bg-[#FAFAF8] border-black/[0.06] opacity-45 cursor-default'
                        : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-900'
                        : isSelected
                        ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-sm cursor-pointer'
                        : 'bg-white hover:bg-[#FAFAF8] border-black/[0.1] text-[#111110] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[9.5px] font-mono uppercase tracking-[0.12em] ${
                          isSelected ? 'text-[#C9A86A]' : 'text-[#8C8A82]'
                        }`}
                      >
                        {p.leftTag}
                      </span>
                      {isMatched && <Check className="w-3.5 h-3.5 text-[#C9A86A]" />}
                    </div>
                    <div className="text-[12.5px] leading-snug font-medium">{p.leftTitle}</div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Visual Architecture Cards */}
            <div className="space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                Conceito / Tecnologia
              </div>
              {rightColumn.map((p) => {
                const isMatched = matchedIds.includes(p.id);
                const isWrong = wrongFlash?.right === p.id;

                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleRightClick(p)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center gap-3 ${
                      isMatched
                        ? 'bg-[#FAFAF8] border-[#C9A86A]/45 opacity-60 cursor-default'
                        : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-900'
                        : selectedLeftId
                        ? 'bg-white hover:border-[#111110] hover:bg-[#FAFAF8] border-black/[0.14] cursor-pointer shadow-xs'
                        : 'bg-white border-black/[0.08] text-[#111110] cursor-pointer'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isMatched
                          ? 'bg-[#121211] text-[#C9A86A]'
                          : 'bg-[#FAFAF8] border border-black/[0.08] text-[#111110]'
                      }`}
                    >
                      {isMatched ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <ConceptIcon name={p.icon} className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-semibold text-[#111110] truncate">
                        {p.rightLabel}
                      </div>
                      <div className="text-[11px] font-mono text-[#8C8A82] truncate">
                        {p.rightSub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => startNewRound(deck)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Baralhar novos cartões
            </button>
          </div>
        </>
      )}
    </div>
  );
};
