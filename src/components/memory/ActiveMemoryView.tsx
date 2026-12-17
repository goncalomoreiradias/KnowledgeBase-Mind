import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  Eye,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, knowledgeGraph, SUBMAPS, USE_CASES } from '../../data';
import { useLearningState } from '../../hooks/useLearningState';
import type { Concept } from '../../types/schema';
import { RichText } from '../common/RichText';

type DeckId =
  | 'priority'
  | 'integration'
  | 'data'
  | 'cloud-infra'
  | 'security-ai'
  | 'acronyms'
  | 'bookmarked';

type SessionMode = 'idle' | 'flashcards' | 'quiz';

interface QuizQuestion {
  id: string;
  conceptId?: string;
  eyebrow: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

interface ActiveMemoryViewProps {
  onSelectConcept: (conceptId: string) => void;
  onOpenDeepDive: (concept: Concept) => void;
  onOpenSubmap: (submapId: string) => void;
  onOpenBlueprint: (blueprintId: string) => void;
}

const DECKS: { id: DeckId; label: string; desc: string }[] = [
  {
    id: 'priority',
    label: 'Prioridade (Repetição Espaçada)',
    desc: 'Conceitos marcados "A rever" e ainda por explorar',
  },
  {
    id: 'integration',
    label: 'Integração & EIP',
    desc: 'APIs, eventos, filas, Saga/Outbox, MFT/EDI e resiliência',
  },
  {
    id: 'data',
    label: 'Bases de Dados & Dados',
    desc: 'SQL vs NoSQL, ODL/EDL/ADL, CDC e governação',
  },
  {
    id: 'cloud-infra',
    label: 'Silício, Cloud & DevOps',
    desc: 'Hardware, Kubernetes, Cloud vs On-Prem e plataformas',
  },
  {
    id: 'security-ai',
    label: 'Cibersegurança & IA',
    desc: 'Zero Trust, TLS/PKI, Ransomware, LLMs, RAG e Agentes',
  },
  {
    id: 'acronyms',
    label: 'Siglas de Solution Architect',
    desc: 'Descodificação rápida de acrónimos reais do dia a dia',
  },
  {
    id: 'bookmarked',
    label: 'Os Meus Guardados',
    desc: 'Apenas conceitos do teu Caderno de Projeto',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ActiveMemoryView: React.FC<ActiveMemoryViewProps> = ({
  onSelectConcept,
  onOpenDeepDive,
  onOpenSubmap,
  onOpenBlueprint,
}) => {
  const {
    state,
    getMastery,
    setConceptMastery,
    toggleConceptBookmark,
    toggleBlueprintBookmark,
    recordSessionResult,
  } = useLearningState();

  const [selectedDeck, setSelectedDeck] = useState<DeckId>('priority');
  const [sessionMode, setSessionMode] = useState<SessionMode>('idle');

  // Flashcards state
  const [flashQueue, setFlashQueue] = useState<Concept[]>([]);
  const [flashIdx, setFlashIdx] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [flashMasteredCount, setFlashMasteredCount] = useState(0);
  const [flashDone, setFlashDone] = useState(false);

  // Quiz 60s state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Mastery telemetry
  const stats = useMemo(() => {
    let mastered = 0;
    let review = 0;
    for (const c of ALL_CONCEPTS) {
      const m = state.conceptMastery[c.id];
      if (m === 'mastered') mastered++;
      else if (m === 'review') review++;
    }
    const unexplored = ALL_CONCEPTS.length - mastered - review;
    const pct = Math.round((mastered / ALL_CONCEPTS.length) * 100);
    const accuracy =
      state.totalAnswered > 0
        ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
        : null;
    return { mastered, review, unexplored, pct, accuracy };
  }, [state]);

  const submapProgress = useMemo(() => {
    return SUBMAPS.map((sm) => {
      const total = sm.conceptIds.length;
      const mastered = sm.conceptIds.filter(
        (id) => state.conceptMastery[id] === 'mastered'
      ).length;
      const review = sm.conceptIds.filter(
        (id) => state.conceptMastery[id] === 'review'
      ).length;
      return {
        submap: sm,
        total,
        mastered,
        review,
        pct: total > 0 ? Math.round((mastered / total) * 100) : 0,
      };
    });
  }, [state.conceptMastery]);

  const bookmarkedConcepts = useMemo(
    () =>
      state.bookmarkedConceptIds
        .map((id) => knowledgeGraph.getConcept(id))
        .filter((c): c is Concept => Boolean(c)),
    [state.bookmarkedConceptIds]
  );

  const bookmarkedBlueprints = useMemo(
    () => USE_CASES.filter((bp) => state.bookmarkedBlueprintIds.includes(bp.id)),
    [state.bookmarkedBlueprintIds]
  );

  const getDeckConcepts = (deck: DeckId): Concept[] => {
    let pool: Concept[] = [];
    if (deck === 'priority') {
      const reviews = ALL_CONCEPTS.filter((c) => getMastery(c.id) === 'review');
      const unexplored = shuffle(ALL_CONCEPTS.filter((c) => getMastery(c.id) === 'unexplored'));
      const mastered = ALL_CONCEPTS.filter((c) => getMastery(c.id) === 'mastered').sort((a, b) => {
        const ta = state.lastReviewedAt[a.id] ?? '';
        const tb = state.lastReviewedAt[b.id] ?? '';
        return ta.localeCompare(tb);
      });
      pool = [...shuffle(reviews), ...unexplored, ...mastered];
      return pool.slice(0, 6);
    }
    if (deck === 'integration') {
      const eipIds = new Set(
        SUBMAPS.find((s) => s.id === 'eip-integration')?.conceptIds ?? []
      );
      pool = ALL_CONCEPTS.filter(
        (c) => eipIds.has(c.id) || c.domainId === 'integration-messaging'
      );
    } else if (deck === 'data') {
      pool = ALL_CONCEPTS.filter(
        (c) => c.domainId === 'databases' || c.domainId === 'data-architecture'
      );
    } else if (deck === 'cloud-infra') {
      pool = ALL_CONCEPTS.filter(
        (c) =>
          c.domainId === 'infra-compute' ||
          c.domainId === 'silicon-os' ||
          c.domainId === 'cloud-models' ||
          c.domainId === 'devops-platform'
      );
    } else if (deck === 'security-ai') {
      pool = ALL_CONCEPTS.filter(
        (c) => c.domainId === 'security-ai' || c.domainId === 'ai-ecosystem'
      );
    } else if (deck === 'bookmarked') {
      pool = bookmarkedConcepts.length > 0 ? bookmarkedConcepts : ALL_CONCEPTS;
    } else {
      pool = ALL_CONCEPTS;
    }

    // Prioritize review -> unexplored -> mastered
    const ordered = [
      ...shuffle(pool.filter((c) => getMastery(c.id) === 'review')),
      ...shuffle(pool.filter((c) => getMastery(c.id) === 'unexplored')),
      ...shuffle(pool.filter((c) => getMastery(c.id) === 'mastered')),
    ];
    return ordered.slice(0, 6);
  };

  const startFlashcards = (deck: DeckId = selectedDeck) => {
    const queue = getDeckConcepts(deck);
    setSelectedDeck(deck);
    setFlashQueue(queue);
    setFlashIdx(0);
    setIsRevealed(false);
    setFlashMasteredCount(0);
    setFlashDone(false);
    setSessionMode('flashcards');
  };

  const startQuiz = (deck: DeckId = selectedDeck) => {
    setSelectedDeck(deck);
    const questions: QuizQuestion[] = [];

    if (deck === 'acronyms') {
      const picked = shuffle(ACRONYMS).slice(0, 5);
      for (const ac of picked) {
        const distractors = shuffle(
          ACRONYMS.filter((x) => x.acronym !== ac.acronym)
        )
          .slice(0, 3)
          .map((x) => `${x.fullNameEn} — ${x.meaningPt}`);
        const correctText = `${ac.fullNameEn} — ${ac.meaningPt}`;
        const opts = shuffle([correctText, ...distractors]);
        questions.push({
          id: `q-ac-${ac.acronym}`,
          conceptId: ac.conceptId,
          eyebrow: `SIGLA · ${ac.category.toUpperCase()}`,
          prompt: `O que significa a sigla "${ac.acronym}" em Arquitetura de Soluções?`,
          options: opts,
          correctIndex: opts.indexOf(correctText),
          rationale: ac.explanation,
        });
      }
    } else {
      const pool = getDeckConcepts(deck);
      const targets = pool.slice(0, 5);
      for (const c of targets) {
        const distractors = shuffle(
          ALL_CONCEPTS.filter((x) => x.id !== c.id)
        )
          .slice(0, 3)
          .map((x) => x.name);
        const opts = shuffle([c.name, ...distractors]);
        questions.push({
          id: `q-c-${c.id}`,
          conceptId: c.id,
          eyebrow: `CONCEITO · ${knowledgeGraph.getDomain(c.domainId)?.shortName.toUpperCase() ?? 'IT'}`,
          prompt: `Qual destes conceitos corresponde à definição: "${c.oneLiner}"`,
          options: opts,
          correctIndex: opts.indexOf(c.name),
          rationale: c.keyTakeaway || c.whyItExists,
        });
      }
    }

    setQuizQuestions(questions);
    setQuizIdx(0);
    setPickedOption(null);
    setQuizCorrect(0);
    setQuizDone(false);
    setSessionMode('quiz');
  };

  const handleFlashRate = (rating: 'review' | 'keep' | 'mastered') => {
    const current = flashQueue[flashIdx];
    if (!current) return;
    if (rating === 'review') {
      setConceptMastery(current.id, 'review');
    } else if (rating === 'mastered') {
      setConceptMastery(current.id, 'mastered');
      setFlashMasteredCount((n) => n + 1);
    }

    if (flashIdx + 1 >= flashQueue.length) {
      const finalGood = flashMasteredCount + (rating === 'mastered' ? 1 : 0);
      recordSessionResult(finalGood, flashQueue.length);
      setFlashDone(true);
    } else {
      setFlashIdx((i) => i + 1);
      setIsRevealed(false);
    }
  };

  const handleQuizPick = (optIdx: number) => {
    if (pickedOption !== null) return;
    const q = quizQuestions[quizIdx];
    if (!q) return;
    setPickedOption(optIdx);
    const isCorrect = optIdx === q.correctIndex;
    if (isCorrect) {
      setQuizCorrect((n) => n + 1);
      if (q.conceptId && getMastery(q.conceptId) === 'review') {
        setConceptMastery(q.conceptId, 'mastered');
      }
    } else if (q.conceptId) {
      setConceptMastery(q.conceptId, 'review');
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      recordSessionResult(quizCorrect, quizQuestions.length);
      setQuizDone(true);
    } else {
      setQuizIdx((i) => i + 1);
      setPickedOption(null);
    }
  };

  const currentFlash = flashQueue[flashIdx];
  const currentQuiz = quizQuestions[quizIdx];

  return (
    <div className="flex-1 overflow-y-auto atlas-paper-grid">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-10 py-8 sm:py-12 space-y-12">
        {/* 1. OBSIDIAN MASTERY OVERVIEW PLATE */}
        <section className="atlas-reveal rounded-[24px] bg-[#121211] text-[#FAFAF8] border border-black/10 shadow-[0_24px_64px_-22px_rgba(17,17,16,0.34)] p-7 sm:p-9 space-y-7 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 right-10 w-80 h-56 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(201,168,106,0.55) 0%, rgba(18,18,17,0) 70%)',
            }}
          />

          <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#A8A69E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />
                <span>Retenção &amp; Memória Ativa</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] font-normal text-[#FAFAF8]">
                Aprende uma vez,{' '}
                <span className="italic text-[#B8B5AC]">retém para sempre.</span>
              </h1>
              <p className="text-[13.5px] text-[#9E9C94] leading-relaxed">
                Treina a memória em sessões curtas de 60 segundos com repetição espaçada, acompanha
                o teu domínio real por mapa e guarda os conceitos do projeto que estás a desenhar
                esta semana.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => startFlashcards(selectedDeck)}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAFAF8] hover:bg-white text-[#111110] text-xs font-semibold transition-all duration-200 cursor-pointer"
              >
                <span>Flash-Check (Recall)</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => startQuiz(selectedDeck)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.14] text-[#FAFAF8] text-xs font-medium transition-all duration-200 cursor-pointer"
              >
                <span>Desafio Rápido (5 Perguntas)</span>
              </button>
            </div>
          </div>

          {/* Swiss Progress Hairline + Tabular Metrics */}
          <div className="relative space-y-4 pt-2 border-t border-white/[0.08]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="uppercase tracking-[0.14em] text-[#8E8C84]">
                Domínio Global do Universo IT
              </span>
              <span className="text-[#C9A86A] tabular-nums">
                {stats.pct}% · {stats.mastered} de {ALL_CONCEPTS.length} conceitos
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C9A86A] to-[#E8D2A6] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${Math.max(stats.pct, stats.mastered > 0 ? 2 : 0)}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-2">
              {[
                { value: stats.mastered, label: 'Dominados', accent: true },
                { value: stats.review, label: 'A Rever', accent: false },
                { value: stats.unexplored, label: 'Por Explorar', accent: false },
                {
                  value: state.bookmarkedConceptIds.length + state.bookmarkedBlueprintIds.length,
                  label: 'Guardados',
                  accent: false,
                },
                {
                  value:
                    stats.accuracy !== null
                      ? `${stats.accuracy}%`
                      : `${state.sessionsCompleted}`,
                  label: stats.accuracy !== null ? 'Precisão' : 'Sessões',
                  accent: false,
                },
              ].map((m) => (
                <div key={m.label}>
                  <div
                    className={`font-mono text-xl font-medium tabular-nums ${
                      m.accent ? 'text-[#C9A86A]' : 'text-[#FAFAF8]'
                    }`}
                  >
                    {m.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E8C84] mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ACTIVE TRAINING ARENA (Deck Selector OR Live Flashcards / Quiz Session) */}
        <section className="atlas-reveal-1 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.09]">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Treino Focado
              </div>
              <h2 className="font-editorial text-2xl sm:text-[28px] text-[#111110] font-normal mt-0.5">
                {sessionMode === 'flashcards'
                  ? 'Sessão de Recall Ativo'
                  : sessionMode === 'quiz'
                  ? 'Desafio Rápido de Arquitetura'
                  : 'Escolhe o baralho de treino'}
              </h2>
            </div>

            {sessionMode !== 'idle' && (
              <button
                type="button"
                onClick={() => setSessionMode('idle')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer self-start sm:self-auto"
              >
                <X className="w-3.5 h-3.5" />
                Terminar sessão
              </button>
            )}
          </div>

          {sessionMode === 'idle' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {DECKS.map((deck) => {
                  const isActive = selectedDeck === deck.id;
                  return (
                    <button
                      key={deck.id}
                      type="button"
                      onClick={() => setSelectedDeck(deck.id)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-[0_10px_28px_-12px_rgba(17,17,16,0.35)]'
                          : 'bg-white hover:bg-black/[0.02] text-[#111110] border-black/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-semibold">{deck.label}</span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#C9A86A] shrink-0" />
                        )}
                      </div>
                      <p
                        className={`text-[12px] mt-1 leading-relaxed ${
                          isActive ? 'text-[#A8A69E]' : 'text-[#63625C]'
                        }`}
                      >
                        {deck.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startFlashcards(selectedDeck)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Arrancar Flash-Check neste baralho</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => startQuiz(selectedDeck)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-black/[0.03] border border-black/[0.12] text-[#111110] text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Arrancar Quiz de 5 Perguntas</span>
                </button>
              </div>
            </div>
          )}

          {/* FLASHCARDS ACTIVE SESSION */}
          {sessionMode === 'flashcards' && (
            <div className="atlas-fade rounded-2xl bg-white border border-black/[0.09] shadow-[0_12px_36px_-14px_rgba(17,17,16,0.08)] p-6 sm:p-8">
              {flashDone ? (
                <div className="text-center max-w-md mx-auto py-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A86A]">
                    Sessão Concluída
                  </div>
                  <h3 className="font-editorial text-3xl text-[#111110] font-normal">
                    {flashMasteredCount} de {flashQueue.length} conceitos dominados
                  </h3>
                  <p className="text-xs text-[#63625C] leading-relaxed">
                    Os conceitos marcados como "A rever" subirão automaticamente para o topo da tua
                    próxima sessão de repetição espaçada.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => startFlashcards(selectedDeck)}
                      className="px-5 py-2.5 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                    >
                      Nova ronda
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionMode('idle')}
                      className="px-5 py-2.5 rounded-xl border border-black/[0.12] text-[#111110] text-xs font-medium cursor-pointer"
                    >
                      Voltar ao painel
                    </button>
                  </div>
                </div>
              ) : currentFlash ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#8C8A82]">
                    <span>
                      CARTÃO {flashIdx + 1} DE {flashQueue.length} ·{' '}
                      {knowledgeGraph.getDomain(currentFlash.domainId)?.shortName.toUpperCase()}
                    </span>
                    <span>{currentFlash.paradigm}</span>
                  </div>

                  <div className="py-4 border-y border-black/[0.07] space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                      Consegues explicar este conceito e porque existe?
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#111110] font-normal">
                      {currentFlash.name}
                    </h3>
                    {currentFlash.aliases.length > 0 && (
                      <p className="text-xs text-[#8C8A82]">
                        Também referido como: {currentFlash.aliases.join(' · ')}
                      </p>
                    )}
                  </div>

                  {!isRevealed ? (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs text-[#63625C]">
                        Tenta formular a explicação mentalmente em 5 segundos antes de revelar.
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsRevealed(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium cursor-pointer shrink-0"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Revelar Resposta
                      </button>
                    </div>
                  ) : (
                    <div className="atlas-fade space-y-5">
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8C8A82]">
                          Definição Clara
                        </div>
                        <div className="text-[13.5px] text-[#111110] leading-relaxed">
                          <RichText text={currentFlash.shortDescription} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-4">
                          <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#8C8A82] mb-1">
                            Analogia do Mundo Real
                          </div>
                          <div className="text-xs text-[#3F3E3A] leading-relaxed">
                            <RichText text={currentFlash.businessAnalogy} />
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A]">
                          <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#C9A86A] mb-1">
                            Ideia-Chave
                          </div>
                          <div className="text-xs text-[#E8E6DF] leading-relaxed">
                            <RichText text={currentFlash.keyTakeaway || currentFlash.whyItExists} />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/[0.07]">
                        <button
                          type="button"
                          onClick={() => onOpenDeepDive(currentFlash)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Abrir explicação completa
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleFlashRate('review')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C9A86A]/50 bg-[#C9A86A]/10 hover:bg-[#C9A86A]/20 text-[#6B4E16] text-xs font-medium cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Ainda confuso (A rever)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFlashRate('keep')}
                            className="px-3.5 py-2 rounded-xl border border-black/[0.1] hover:bg-black/[0.03] text-[#111110] text-xs font-medium cursor-pointer"
                          >
                            Seguinte
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFlashRate('mastered')}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5 text-[#C9A86A]" />
                            Dominado
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}

          {/* QUIZ 60s ACTIVE SESSION */}
          {sessionMode === 'quiz' && (
            <div className="atlas-fade rounded-2xl bg-white border border-black/[0.09] shadow-[0_12px_36px_-14px_rgba(17,17,16,0.08)] p-6 sm:p-8">
              {quizDone ? (
                <div className="text-center max-w-md mx-auto py-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A86A]">
                    Resultado do Desafio
                  </div>
                  <h3 className="font-editorial text-3xl text-[#111110] font-normal">
                    {quizCorrect} em {quizQuestions.length} respostas certas
                  </h3>
                  <p className="text-xs text-[#63625C] leading-relaxed">
                    Qualquer conceito em que tenhas falhado foi automaticamente marcado como "A
                    rever" para o consolidares na próxima ronda.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => startQuiz(selectedDeck)}
                      className="px-5 py-2.5 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                    >
                      Novo desafio
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionMode('idle')}
                      className="px-5 py-2.5 rounded-xl border border-black/[0.12] text-[#111110] text-xs font-medium cursor-pointer"
                    >
                      Voltar ao painel
                    </button>
                  </div>
                </div>
              ) : currentQuiz ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#8C8A82]">
                    <span>
                      PERGUNTA {quizIdx + 1} DE {quizQuestions.length} · {currentQuiz.eyebrow}
                    </span>
                    <span>
                      CERTAS: {quizCorrect}/{quizIdx + (pickedOption !== null ? 1 : 0)}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl text-[#111110] font-normal leading-snug">
                    {currentQuiz.prompt}
                  </h3>

                  <div className="grid grid-cols-1 gap-2.5">
                    {currentQuiz.options.map((opt, i) => {
                      const letter = String.fromCharCode(65 + i);
                      const isPicked = pickedOption === i;
                      const isCorrect = i === currentQuiz.correctIndex;
                      let style =
                        'bg-[#FAFAF8] hover:bg-black/[0.04] border-black/[0.08] text-[#111110]';
                      if (pickedOption !== null) {
                        if (isCorrect) {
                          style = 'bg-[#121211] border-[#121211] text-[#FAFAF8]';
                        } else if (isPicked) {
                          style = 'bg-rose-50 border-rose-300 text-rose-900';
                        } else {
                          style = 'bg-[#FAFAF8] border-black/[0.06] text-[#8C8A82] opacity-60';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={pickedOption !== null}
                          onClick={() => handleQuizPick(i)}
                          className={`text-left px-4 py-3 rounded-xl border text-[13px] transition-all duration-200 flex items-start gap-3 ${style} ${
                            pickedOption === null ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-semibold opacity-70 mt-0.5 shrink-0">
                            {letter}
                          </span>
                          <span className="flex-1 leading-snug">{opt}</span>
                          {pickedOption !== null && isCorrect && (
                            <Check className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {pickedOption !== null && (
                    <div className="atlas-fade rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-[#3F3E3A] leading-relaxed">
                        <span className="font-mono uppercase tracking-wider text-[10px] text-[#8C8A82] block mb-1">
                          Nota de Arquitetura
                        </span>
                        <RichText text={currentQuiz.rationale} />
                      </div>
                      <button
                        type="button"
                        onClick={handleQuizNext}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium shrink-0 cursor-pointer self-end sm:self-center"
                      >
                        <span>
                          {quizIdx + 1 >= quizQuestions.length ? 'Ver Resultado' : 'Seguinte'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </section>

        {/* 3. PROGRESS BY SUB-MAP (14 Percursos) */}
        <section className="atlas-reveal-2 space-y-4">
          <div className="pb-3 border-b border-black/[0.09]">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
              Mapa de Domínio
            </div>
            <h2 className="font-editorial text-2xl sm:text-[26px] text-[#111110] font-normal mt-0.5">
              Progresso pelos {SUBMAPS.length} sub-mapas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {submapProgress.map(({ submap, total, mastered, review, pct }, i) => (
              <button
                key={submap.id}
                type="button"
                onClick={() => onOpenSubmap(submap.id)}
                className="group text-left py-4 px-3 -mx-3 rounded-xl border-b border-black/[0.07] hover:bg-black/[0.025] transition-all duration-200 cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-[11px] text-[#9A9890]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13.5px] font-semibold text-[#111110] truncate group-hover:translate-x-0.5 transition-transform">
                      {submap.shortTitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] tabular-nums">
                    {review > 0 && (
                      <span className="text-[#9A742B]">{review} a rever</span>
                    )}
                    <span className="text-[#63625C]">
                      {mastered}/{total}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-black/25 group-hover:text-[#111110] transition-colors" />
                  </div>
                </div>
                <div className="h-1 w-full rounded-full bg-black/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#111110] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. PERSONAL PROJECT NOTEBOOK (BOOKMARKED CONCEPTS & BLUEPRINTS) */}
        <section className="atlas-reveal-3 space-y-4">
          <div className="pb-3 border-b border-black/[0.09] flex items-end justify-between gap-3">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Caderno de Projeto
              </div>
              <h2 className="font-editorial text-2xl sm:text-[26px] text-[#111110] font-normal mt-0.5">
                Conceitos &amp; Blueprints guardados
              </h2>
            </div>
            <span className="font-mono text-xs text-[#8C8A82]">
              {bookmarkedConcepts.length} conceitos · {bookmarkedBlueprints.length} blueprints
            </span>
          </div>

          {bookmarkedConcepts.length === 0 && bookmarkedBlueprints.length === 0 ? (
            <div className="rounded-2xl bg-white border border-black/[0.07] p-8 text-center space-y-2">
              <Bookmark className="w-5 h-5 text-[#9A9890] mx-auto" />
              <div className="text-sm font-medium text-[#111110]">
                O teu Caderno de Projeto ainda está vazio
              </div>
              <p className="text-xs text-[#63625C] max-w-md mx-auto leading-relaxed">
                Clica em <strong>"Guardar"</strong> em qualquer conceito ou Blueprint para criares
                uma lista rápida de referência para os projetos em que estás a trabalhar.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Saved Concepts */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Conceitos Guardados ({bookmarkedConcepts.length})
                </div>
                {bookmarkedConcepts.length === 0 ? (
                  <p className="text-xs text-[#8C8A82] py-3">Nenhum conceito guardado.</p>
                ) : (
                  <div className="divide-y divide-black/[0.07] border-t border-black/[0.07]">
                    {bookmarkedConcepts.map((c) => (
                      <div
                        key={c.id}
                        className="py-3 flex items-center justify-between gap-3 group"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectConcept(c.id)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="text-[13px] font-semibold text-[#111110] group-hover:underline truncate">
                            {c.name}
                          </div>
                          <div className="text-[11.5px] text-[#63625C] truncate">{c.oneLiner}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleConceptBookmark(c.id)}
                          className="p-1.5 rounded-lg text-[#9A9890] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remover dos guardados"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Saved Blueprints */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Blueprints Guardados ({bookmarkedBlueprints.length})
                </div>
                {bookmarkedBlueprints.length === 0 ? (
                  <p className="text-xs text-[#8C8A82] py-3">Nenhum Blueprint guardado.</p>
                ) : (
                  <div className="divide-y divide-black/[0.07] border-t border-black/[0.07]">
                    {bookmarkedBlueprints.map((bp) => (
                      <div
                        key={bp.id}
                        className="py-3 flex items-center justify-between gap-3 group"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenBlueprint(bp.id)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82]">
                            {bp.folder}
                          </div>
                          <div className="text-[13px] font-semibold text-[#111110] group-hover:underline truncate">
                            {bp.title}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBlueprintBookmark(bp.id)}
                          className="p-1.5 rounded-lg text-[#9A9890] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remover dos guardados"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
