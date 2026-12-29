import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronRight,
  Compass,
  HelpCircle,
  Landmark,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  BANKING_PILLARS,
  BANKING_STATS,
  findBankingPillar,
  findBankingQuestion,
  findBankingTopic,
} from '../../data/banking';
import type {
  BankingDetailQuestion,
  BankingPillarId,
  MacroFlowLens,
} from '../../types/banking';
import { RichText } from '../common/RichText';
import { BankingEcosystemDiagram } from './BankingEcosystemDiagram';

interface BankingPanoramaViewProps {
  activePillarId: BankingPillarId | null;
  activeTopicId: string | null;
  activeQuestionId: string | null;
  onSelectPillar: (pillarId: BankingPillarId | null) => void;
  onSelectTopic: (topicId: string | null, pillarId?: BankingPillarId) => void;
  onSelectQuestion: (questionId: string | null) => void;
  onJumpToQuestionGlobal: (questionId: string) => void;
  onJumpToGlossaryTerm: (termQuery: string) => void;
  onOpenCircuits: () => void;
}

const LEVEL_BADGE_STYLES: Record<string, string> = {
  Essencial: 'bg-[#0F4C3A]/10 text-[#0F4C3A] border-[#0F4C3A]/20',
  Intermédio: 'bg-[#B8924A]/15 text-[#7A541C] border-[#B8924A]/30',
  Avançado: 'bg-[#8E292B]/10 text-[#8E292B] border-[#8E292B]/20',
};

export const BankingPanoramaView: React.FC<BankingPanoramaViewProps> = ({
  activePillarId,
  activeTopicId,
  activeQuestionId,
  onSelectPillar,
  onSelectTopic,
  onSelectQuestion,
  onJumpToQuestionGlobal,
  onJumpToGlossaryTerm,
  onOpenCircuits,
}) => {
  const [activeLensId, setActiveLensId] = useState<MacroFlowLens['id']>('money-liquidity');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const resolvedTopic = useMemo(
    () => (activeTopicId ? findBankingTopic(activeTopicId) ?? null : null),
    [activeTopicId]
  );

  const activePillar = useMemo(() => {
    if (resolvedTopic) return resolvedTopic.pillar;
    if (activePillarId) return findBankingPillar(activePillarId) ?? null;
    return null;
  }, [activePillarId, resolvedTopic]);

  const currentDepth: 1 | 2 | 3 | 4 = activeQuestionId
    ? 4
    : resolvedTopic
    ? 3
    : activePillar
    ? 2
    : 1;

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePillarId, activeTopicId]);

  const handleGoLevel1 = () => {
    onSelectQuestion(null);
    onSelectTopic(null);
    onSelectPillar(null);
  };

  const handleGoLevel2 = (pillarId: BankingPillarId) => {
    onSelectQuestion(null);
    onSelectTopic(null);
    onSelectPillar(pillarId);
  };

  const handleGoLevel3 = (topicId: string, pillarId?: BankingPillarId) => {
    onSelectQuestion(null);
    onSelectTopic(topicId, pillarId);
  };

  const handleToggleQuestion = (q: BankingDetailQuestion) => {
    if (activeQuestionId === q.id) {
      onSelectQuestion(null);
    } else {
      onSelectQuestion(q.id);
    }
  };

  const depthSteps = [
    {
      level: 1 as const,
      label: 'Visão de Todo',
      value: '6 Pilares',
      active: currentDepth === 1,
      reached: currentDepth >= 1,
      onClick: handleGoLevel1,
    },
    {
      level: 2 as const,
      label: 'Pilar',
      value: activePillar ? `${activePillar.roman} · ${activePillar.shortName}` : 'Escolher pilar',
      active: currentDepth === 2,
      reached: Boolean(activePillar),
      onClick: activePillar ? () => handleGoLevel2(activePillar.id) : undefined,
    },
    {
      level: 3 as const,
      label: 'Mecanismo',
      value: resolvedTopic ? `${resolvedTopic.topic.code} · ${resolvedTopic.topic.title}` : 'Anatomia & Números',
      active: currentDepth === 3,
      reached: Boolean(resolvedTopic),
      onClick: resolvedTopic
        ? () => {
            onSelectQuestion(null);
          }
        : undefined,
    },
    {
      level: 4 as const,
      label: 'Dúvida ao Detalhe',
      value: activeQuestionId ? 'Foco na questão' : 'Q&A profundo',
      active: currentDepth === 4,
      reached: Boolean(activeQuestionId),
      onClick: undefined,
    },
  ];

  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto banking-ledger-surface">
      {/* STICKY 4-LEVEL PROGRESSIVE ZOOM BREADCRUMB BAR */}
      <div className="sticky top-0 z-20 bg-[#F6F3EC]/92 backdrop-blur-md border-b border-[#0B1F1A]/[0.09]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {depthSteps.map((step, idx) => (
              <React.Fragment key={step.level}>
                {idx > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-[#74827C]/60 shrink-0" />
                )}
                <button
                  type="button"
                  disabled={!step.onClick}
                  onClick={step.onClick}
                  className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-left transition-all shrink-0 ${
                    step.active
                      ? 'bg-[#0B1F1A] text-[#F6F3EC] shadow-xs'
                      : step.reached && step.onClick
                      ? 'bg-white/80 hover:bg-white text-[#10201B] border border-[#0B1F1A]/10 cursor-pointer'
                      : 'text-[#74827C] opacity-65 cursor-default'
                  }`}
                >
                  <span
                    className={`font-mono text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 rounded ${
                      step.active
                        ? 'bg-[#D4B475]/20 text-[#D4B475]'
                        : step.reached
                        ? 'bg-[#0F4C3A]/10 text-[#0F4C3A]'
                        : 'bg-black/[0.05] text-[#74827C]'
                    }`}
                  >
                    N{step.level}
                  </span>
                  <span className="text-[11.5px] font-medium max-w-[180px] truncate">
                    {step.level === 1 ? step.label : step.reached ? step.value : step.label}
                  </span>
                </button>
              </React.Fragment>
            ))}
          </div>

          {currentDepth > 1 && (
            <button
              type="button"
              onClick={() => {
                if (currentDepth === 4) {
                  onSelectQuestion(null);
                } else if (currentDepth === 3 && activePillar) {
                  handleGoLevel2(activePillar.id);
                } else {
                  handleGoLevel1();
                }
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#0B1F1A] text-[#10201B] hover:text-[#F6F3EC] border border-[#0B1F1A]/12 text-[11px] font-medium transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Subir 1 nível</span>
            </button>
          )}
        </div>
      </div>

      {/* MAIN CONTENT BODY — ADAPTS CLEANLY BY ZOOM LEVEL */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8">
        {/* ================================================================
            LEVEL 1: VISÃO DE TODO (MACRO ECOSYSTEM + 6 PILLARS LEDGER)
        ================================================================ */}
        {currentDepth === 1 && (
          <div className="atlas-reveal space-y-8">
            {/* Institutional Editorial Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#0B1F1A]/[0.1]">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#0F4C3A]">
                  <Landmark className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Edição II · Banca &amp; Mercados Financeiros</span>
                </div>
                <h1 className="font-editorial text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.024em] text-[#10201B] font-normal">
                  O sistema financeiro{' '}
                  <span className="italic text-[#0F4C3A]">visto de cima, até ao detalhe.</span>
                </h1>
                <p className="text-[13.5px] sm:text-[15px] text-[#4C5B55] leading-[1.65] max-w-2xl">
                  Começa pela visão de conjunto dos <strong>6 pilares</strong> que movem dinheiro,
                  juros e risco na economia. Clica em qualquer pilar para descer ao nível dos
                  mecanismos, exemplos numéricos reais e dúvidas ao pormenor.
                </p>
              </div>

              {/* Compact Tabular Edition Counters */}
              <div className="flex items-center gap-5 shrink-0 bg-white/80 border border-[#0B1F1A]/[0.09] rounded-2xl px-5 py-3.5">
                {[
                  { val: BANKING_STATS.pillars, label: 'Pilares' },
                  { val: BANKING_STATS.topics, label: 'Mecanismos' },
                  { val: BANKING_STATS.questions, label: 'Dúvidas' },
                  { val: BANKING_STATS.glossaryTerms, label: 'Rácios' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-mono text-lg font-semibold tabular-nums text-[#10201B]">
                      {s.val}
                    </div>
                    <div className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-[#74827C]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Macro Ecosystem Diagram */}
            <BankingEcosystemDiagram
              onSelectPillar={handleGoLevel2}
              activeLensId={activeLensId}
              onChangeLens={setActiveLensId}
            />

            {/* 6 Pillars Structured Institutional Ledger Grid */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#74827C]">
                    Escolher Pilar para Descer ao Nível 2
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-[28px] text-[#10201B] font-normal">
                    Os 6 Pilares da Banca &amp; Mercados
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onOpenCircuits}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A] hover:text-[#0B1F1A] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>Prefere ver o dinheiro em movimento? Ver Circuitos End-to-End</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {BANKING_PILLARS.map((pillar) => {
                  const topicCount = pillar.subAreas.reduce((sum, a) => sum + a.topics.length, 0);
                  const qCount = pillar.subAreas.reduce(
                    (sum, a) => sum + a.topics.reduce((qs, t) => qs + t.deepQuestions.length, 0),
                    0
                  );
                  return (
                    <div
                      key={pillar.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => handleGoLevel2(pillar.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleGoLevel2(pillar.id);
                        }
                      }}
                      className="group bg-[#FDFCF9] hover:bg-white rounded-2xl border border-[#0B1F1A]/[0.1] hover:border-[#0F4C3A]/45 p-5 flex flex-col justify-between gap-4 shadow-[0_2px_10px_rgba(11,31,26,0.03)] hover:shadow-[0_14px_34px_-16px_rgba(11,31,26,0.2)] transition-all duration-300 cursor-pointer"
                    >
                      <div className="space-y-3">
                        {/* Top Ledger Stamp */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="font-editorial italic text-lg leading-none"
                              style={{ color: pillar.accentHex }}
                            >
                              {pillar.roman}.
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-[#0B1F1A]/[0.045] text-[#4C5B55]">
                              {pillar.code}
                            </span>
                          </div>
                          <div className="text-right">
                            <div
                              className="font-mono text-xs font-semibold tabular-nums"
                              style={{ color: pillar.accentHex }}
                            >
                              {pillar.anchorMetric.value}
                            </div>
                            <div className="text-[9.5px] text-[#74827C]">
                              {pillar.anchorMetric.label}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#10201B] group-hover:text-[#0F4C3A] transition-colors">
                            {pillar.name}
                          </h3>
                          <p className="text-[12.5px] text-[#4C5B55] leading-[1.55] mt-1.5">
                            {pillar.tagline}
                          </p>
                        </div>

                        {/* Sub-Area Preview Tags */}
                        <div className="space-y-1.5 pt-2 border-t border-[#0B1F1A]/[0.07]">
                          {pillar.subAreas.map((sub) => (
                            <div
                              key={sub.id}
                              className="flex items-center gap-2 text-[11.5px] text-[#4C5B55]"
                            >
                              <span className="font-mono text-[10px] text-[#B8924A] shrink-0">
                                {sub.code}
                              </span>
                              <span className="truncate">{sub.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#0B1F1A]/[0.07] text-[11.5px]">
                        <span className="font-mono text-[10.5px] text-[#74827C]">
                          {topicCount} mecanismos · {qCount} dúvidas
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0F4C3A] group-hover:translate-x-0.5 transition-transform">
                          Descer <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            LEVEL 2: PILAR & SUB-ÁREAS (DOMAIN DRILL-DOWN)
        ================================================================ */}
        {currentDepth === 2 && activePillar && (
          <div className="atlas-reveal space-y-7">
            {/* Sovereign Emerald Monograph Banner for this Pillar */}
            <div className="rounded-[24px] bg-[#0B1F1A] text-[#F6F3EC] p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(11,31,26,0.5)] relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-20 right-10 w-80 h-56 rounded-full opacity-25 blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${activePillar.accentHex} 0%, transparent 70%)`,
                }}
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#D4B475]">
                    <span>Nível 2 · Pilar {activePillar.roman} ({activePillar.code})</span>
                  </div>
                  <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] font-normal text-[#F6F3EC]">
                    {activePillar.name}
                  </h1>
                  <p className="text-[13.5px] sm:text-[14.5px] text-[#C5D1CC] leading-[1.65] max-w-2xl">
                    {activePillar.roleInSystem}
                  </p>
                </div>

                {/* Anchor Benchmark Box */}
                <div className="lg:col-span-4 rounded-2xl bg-white/[0.05] border border-white/[0.1] p-4 space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4B475]">
                    Referência Estrutural
                  </div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#F6F3EC]">
                    {activePillar.anchorMetric.value}
                  </div>
                  <div className="text-xs font-medium text-[#E5E2D9]">
                    {activePillar.anchorMetric.label}
                  </div>
                  <p className="text-[11.5px] text-[#9CB5AC] leading-snug">
                    {activePillar.anchorMetric.context}
                  </p>
                </div>
              </div>

              {/* Direct Cross-Pillar Connections Ribbon */}
              <div className="relative mt-6 pt-5 border-t border-white/[0.1]">
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#9CB5AC] mb-2.5">
                  Como este pilar se liga ao resto do sistema (clica para saltar):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {activePillar.connectedPillarIds.map((conn) => {
                    const target = findBankingPillar(conn.targetId);
                    if (!target) return null;
                    return (
                      <button
                        key={conn.targetId}
                        type="button"
                        onClick={() => handleGoLevel2(target.id)}
                        className="group text-left p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] hover:border-[#D4B475]/50 transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#F6F3EC]">
                          <span>
                            {target.roman}. {target.shortName}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4B475] opacity-70 group-hover:opacity-100 shrink-0" />
                        </div>
                        <p className="text-[10.5px] text-[#9CB5AC] mt-1 leading-snug line-clamp-2">
                          {conn.flowLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sub-Areas & Mechanisms Cards (Drill down into Level 3) */}
            <div className="space-y-6">
              {activePillar.subAreas.map((subArea) => (
                <section key={subArea.id} className="space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2.5 border-b border-[#0B1F1A]/[0.1]">
                    <div>
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#B8924A]">
                        Sub-Área {subArea.code}
                      </div>
                      <h2 className="font-editorial text-2xl text-[#10201B] font-normal mt-0.5">
                        {subArea.title}
                      </h2>
                      <p className="text-[12.5px] text-[#4C5B55] mt-0.5">{subArea.tagline}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {subArea.actors.map((actor) => (
                        <span
                          key={actor}
                          className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-white border border-[#0B1F1A]/[0.09] text-[#4C5B55]"
                        >
                          {actor}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subArea.topics.map((topic) => (
                      <div
                        key={topic.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleGoLevel3(topic.id, activePillar.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleGoLevel3(topic.id, activePillar.id);
                          }
                        }}
                        className="group bg-[#FDFCF9] hover:bg-white rounded-2xl border border-[#0B1F1A]/[0.1] hover:border-[#0F4C3A]/50 p-5 flex flex-col justify-between gap-4 shadow-[0_2px_10px_rgba(11,31,26,0.03)] hover:shadow-[0_14px_32px_-16px_rgba(11,31,26,0.2)] transition-all duration-200 cursor-pointer"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#0F4C3A] bg-[#0F4C3A]/[0.08] px-2 py-0.5 rounded">
                              {topic.code}
                            </span>
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                                LEVEL_BADGE_STYLES[topic.level]
                              }`}
                            >
                              {topic.level}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-[16.5px] font-semibold text-[#10201B] group-hover:text-[#0F4C3A] transition-colors leading-snug">
                              {topic.title}
                            </h3>
                            <p className="text-[12px] text-[#74827C] mt-0.5">{topic.subtitle}</p>
                          </div>

                          <p className="text-[13px] text-[#374640] leading-[1.6] bg-[#F6F3EC] rounded-xl p-3 border border-[#0B1F1A]/[0.06]">
                            {topic.plainPortuguese}
                          </p>
                        </div>

                        <div className="space-y-2.5">
                          {/* Preview of Level 4 Questions inside this Topic */}
                          <div className="space-y-1">
                            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#74827C] flex items-center gap-1">
                              <HelpCircle className="w-3 h-3 text-[#B8924A]" />
                              <span>Dúvidas ao detalhe incluídas ({topic.deepQuestions.length})</span>
                            </div>
                            {topic.deepQuestions.slice(0, 2).map((q) => (
                              <div
                                key={q.id}
                                className="text-[11.5px] text-[#4C5B55] truncate pl-4 relative before:content-['•'] before:absolute before:left-1 before:text-[#B8924A]"
                              >
                                {q.question}
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-[#0B1F1A]/[0.08] text-xs">
                            <span className="font-mono text-[10.5px] text-[#74827C]">
                              4 passos + exemplo numérico
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0F4C3A] group-hover:translate-x-0.5 transition-transform">
                              Abrir mecanismo <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            LEVEL 3 & 4: MECANISMO, ANATOMIA NUMÉRICA & DÚVIDAS AO DETALHE
        ================================================================ */}
        {currentDepth >= 3 && resolvedTopic && (
          <div className="atlas-reveal grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* MAIN MONOGRAPH COLUMN */}
            <div className="lg:col-span-8 space-y-6">
              {/* Monograph Header Plate */}
              <div className="rounded-[22px] bg-[#0B1F1A] text-[#F6F3EC] p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#D4B475]">
                    <span>
                      Nível 3 · {resolvedTopic.pillar.roman}. {resolvedTopic.pillar.shortName}
                    </span>
                    <span className="opacity-40">/</span>
                    <span>{resolvedTopic.topic.code}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-[#E8D2A2] border border-[#D4B475]/30">
                    {resolvedTopic.topic.level}
                  </span>
                </div>

                <div>
                  <h1 className="font-editorial text-2xl sm:text-[36px] leading-[1.1] font-normal text-[#F6F3EC]">
                    {resolvedTopic.topic.title}
                  </h1>
                  <p className="text-xs sm:text-[14px] text-[#B8C7C1] mt-1.5">
                    {resolvedTopic.topic.subtitle}
                  </p>
                </div>

                {/* Plain Portuguese Clarity Box */}
                <div className="rounded-xl bg-white/[0.06] border border-[#D4B475]/30 p-4 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4B475] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Em Português Claro
                  </div>
                  <p className="text-[13.5px] sm:text-[14.5px] text-[#F6F3EC] leading-[1.6]">
                    {resolvedTopic.topic.plainPortuguese}
                  </p>
                </div>
              </div>

              {/* Executive Institutional Breakdown */}
              <div className="bg-[#FDFCF9] rounded-2xl border border-[#0B1F1A]/[0.1] p-5 sm:p-6 space-y-2.5">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#0F4C3A] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Visão Institucional &amp; Técnica
                </div>
                <div className="text-[13.5px] sm:text-[14px] text-[#283631] leading-[1.72]">
                  <RichText text={resolvedTopic.topic.executiveSummary} />
                </div>
              </div>

              {/* 4-Step Mechanism Breakdown */}
              <div className="bg-[#FDFCF9] rounded-2xl border border-[#0B1F1A]/[0.1] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#0F4C3A] flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Como Funciona na Prática (Passo a Passo)
                  </div>
                </div>
                <div className="space-y-3">
                  {resolvedTopic.topic.howItWorksSteps.map((s) => (
                    <div
                      key={s.step}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#F6F3EC]/80 border border-[#0B1F1A]/[0.07]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#F6F3EC] bg-[#0B1F1A] w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        {s.step}
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <h3 className="text-[13.5px] font-semibold text-[#10201B]">{s.title}</h3>
                        <p className="text-[12.5px] text-[#4C5B55] leading-[1.6]">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Swiss Financial Numerical Ledger Example */}
              <div className="bg-white rounded-2xl border border-[#0B1F1A]/[0.12] overflow-hidden shadow-[0_4px_18px_-8px_rgba(11,31,26,0.1)]">
                <div className="px-5 sm:px-6 py-4 bg-[#0B1F1A]/[0.03] border-b border-[#0B1F1A]/[0.08] space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#B8924A] flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5" /> Exemplo Numérico Real
                  </div>
                  <h3 className="font-editorial text-xl text-[#10201B] font-normal">
                    {resolvedTopic.topic.numericalExample.title}
                  </h3>
                  <p className="text-xs text-[#4C5B55]">
                    {resolvedTopic.topic.numericalExample.scenario}
                  </p>
                </div>

                <div className="divide-y divide-[#0B1F1A]/[0.07]">
                  {resolvedTopic.topic.numericalExample.rows.map((row) => (
                    <div
                      key={row.label}
                      className="px-5 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium text-[#10201B]">{row.label}</div>
                        {row.note && (
                          <div className="text-[11px] text-[#74827C]">{row.note}</div>
                        )}
                      </div>
                      <div
                        className={`font-mono text-[13px] font-semibold tabular-nums shrink-0 ${
                          row.highlight === 'positive'
                            ? 'text-[#0E7C66]'
                            : row.highlight === 'negative'
                            ? 'text-[#9E2A2B]'
                            : row.highlight === 'accent'
                            ? 'text-[#8A6421]'
                            : 'text-[#10201B]'
                        }`}
                      >
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-5 sm:px-6 py-3.5 bg-[#0F4C3A]/[0.05] border-t border-[#0B1F1A]/[0.08] text-[12.5px] text-[#10201B] leading-[1.6]">
                  <strong className="text-[#0F4C3A]">Ideia-chave:</strong>{' '}
                  {resolvedTopic.topic.numericalExample.takeaway}
                </div>
              </div>

              {/* Common Pitfall / Watch Out Callout */}
              <div className="rounded-2xl bg-[#FBF4F4] border border-[#8E292B]/20 p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8E292B]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Armadilha Comum · {resolvedTopic.topic.watchOutFor.contrastWith}</span>
                </div>
                <h3 className="text-[14px] font-semibold text-[#3B1314]">
                  {resolvedTopic.topic.watchOutFor.title}
                </h3>
                <p className="text-[12.5px] text-[#5C2B2C] leading-[1.6]">
                  {resolvedTopic.topic.watchOutFor.explanation}
                </p>
              </div>

              {/* ==========================================================
                  LEVEL 4: DÚVIDAS AO DETALHE (DEEP Q&A DRILL-DOWN)
              ========================================================== */}
              <section className="space-y-3.5 pt-2">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2.5 border-b border-[#0B1F1A]/[0.12]">
                  <div>
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#B8924A] flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Nível 4 · Descer às Dúvidas ao Detalhe</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-[26px] text-[#10201B] font-normal mt-0.5">
                      Perguntas reais sobre este tema
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-[#74827C]">
                    Clica numa dúvida para abrir a análise completa
                  </span>
                </div>

                <div className="space-y-3">
                  {resolvedTopic.topic.deepQuestions.map((q) => {
                    const isOpen = activeQuestionId === q.id;
                    return (
                      <div
                        key={q.id}
                        className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                          isOpen
                            ? 'bg-white border-[#0F4C3A] shadow-[0_16px_38px_-18px_rgba(11,31,26,0.28)]'
                            : 'bg-[#FDFCF9] border-[#0B1F1A]/[0.1] hover:border-[#0F4C3A]/45'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleQuestion(q)}
                          className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[9.5px] font-mono uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-[#0B1F1A]/[0.05] text-[#4C5B55]">
                                {q.category}
                              </span>
                              <span
                                className={`text-[9.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                                  LEVEL_BADGE_STYLES[q.level]
                                }`}
                              >
                                {q.level}
                              </span>
                            </div>
                            <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#10201B] leading-snug">
                              {q.question}
                            </h3>
                            {!isOpen && (
                              <p className="text-[12.5px] text-[#4C5B55] line-clamp-2 leading-relaxed">
                                {q.shortAnswer}
                              </p>
                            )}
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-[#0F4C3A] shrink-0 mt-1 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 space-y-4 border-t border-[#0B1F1A]/[0.08] pt-4">
                            {/* Resposta Direta */}
                            <div className="rounded-xl bg-[#0F4C3A]/[0.06] border border-[#0F4C3A]/15 p-3.5">
                              <div className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#0F4C3A] mb-1">
                                Resposta Direta
                              </div>
                              <p className="text-[13.5px] font-medium text-[#10201B] leading-[1.6]">
                                {q.shortAnswer}
                              </p>
                            </div>

                            {/* Explicação Detalhada */}
                            <div className="text-[13px] sm:text-[13.5px] text-[#283631] leading-[1.72]">
                              <RichText text={q.detailedExplanation} />
                            </div>

                            {/* Formula / Rule of Thumb */}
                            {q.formulaOrRule && (
                              <div className="rounded-xl bg-[#0B1F1A] text-[#F6F3EC] p-4 space-y-1.5">
                                <div className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#D4B475]">
                                  {q.formulaOrRule.label}
                                </div>
                                <pre className="font-mono text-xs sm:text-[13px] text-[#F6F3EC] whitespace-pre-wrap leading-relaxed">
                                  {q.formulaOrRule.expression}
                                </pre>
                                <p className="text-[11.5px] text-[#A8BCB5] pt-1 border-t border-white/10">
                                  {q.formulaOrRule.interpretation}
                                </p>
                              </div>
                            )}

                            {/* Real World Case */}
                            {q.realWorldCase && (
                              <div className="rounded-xl bg-[#FAF5EC] border border-[#B8924A]/30 p-3.5 space-y-1">
                                <div className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#7A541C]">
                                  Caso Real · {q.realWorldCase.title}
                                </div>
                                <p className="text-[12.5px] text-[#3F3525] leading-[1.6]">
                                  {q.realWorldCase.summary}
                                </p>
                              </div>
                            )}

                            {/* Follow-up Rabbit-Hole Questions */}
                            {q.followUpQuestionIds && q.followUpQuestionIds.length > 0 && (
                              <div className="pt-2 space-y-1.5">
                                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#74827C]">
                                  Continuar a descer — dúvidas ligadas:
                                </div>
                                <div className="flex flex-col gap-1.5">
                                  {q.followUpQuestionIds.map((fid) => {
                                    const targetQ = findBankingQuestion(fid);
                                    if (!targetQ) return null;
                                    return (
                                      <button
                                        key={fid}
                                        type="button"
                                        onClick={() => onJumpToQuestionGlobal(fid)}
                                        className="group flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6F3EC] hover:bg-[#0B1F1A] text-[#10201B] hover:text-[#F6F3EC] border border-[#0B1F1A]/10 text-left text-xs font-medium transition-colors cursor-pointer"
                                      >
                                        <span className="truncate">{targetQ.question.question}</span>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* RIGHT STICKY NAVIGATION & CROSS-LINK RAIL */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-16">
              {/* Sibling Topics inside same Pillar */}
              <div className="bg-[#FDFCF9] rounded-2xl border border-[#0B1F1A]/[0.1] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#74827C]">
                    Neste Pilar ({resolvedTopic.pillar.shortName})
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGoLevel2(resolvedTopic.pillar.id)}
                    className="text-[10.5px] font-medium text-[#0F4C3A] hover:underline cursor-pointer"
                  >
                    Ver pilar
                  </button>
                </div>
                <div className="space-y-1.5">
                  {resolvedTopic.pillar.subAreas.flatMap((sa) =>
                    sa.topics.map((t) => {
                      const isCurrent = t.id === resolvedTopic.topic.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => handleGoLevel3(t.id, resolvedTopic.pillar.id)}
                          className={`w-full text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A]'
                              : 'bg-white hover:bg-[#F6F3EC] text-[#10201B] border-[#0B1F1A]/[0.08]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono text-[9.5px] ${
                                isCurrent ? 'text-[#D4B475]' : 'text-[#0F4C3A]'
                              }`}
                            >
                              {t.code}
                            </span>
                            <span
                              className={`text-[9.5px] font-mono ${
                                isCurrent ? 'text-[#9CB5AC]' : 'text-[#74827C]'
                              }`}
                            >
                              {t.deepQuestions.length} Q&amp;A
                            </span>
                          </div>
                          <div className="text-xs font-semibold leading-snug mt-0.5">{t.title}</div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Cross-Pillar Related Mechanisms */}
              {resolvedTopic.topic.relatedTopicIds.length > 0 && (
                <div className="bg-[#FDFCF9] rounded-2xl border border-[#0B1F1A]/[0.1] p-4 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#74827C] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#B8924A]" /> Ligações noutros Pilares
                  </div>
                  <div className="space-y-1.5">
                    {resolvedTopic.topic.relatedTopicIds.map((rid) => {
                      const rel = findBankingTopic(rid);
                      if (!rel) return null;
                      return (
                        <button
                          key={rid}
                          type="button"
                          onClick={() => handleGoLevel3(rel.topic.id, rel.pillar.id)}
                          className="group w-full text-left p-2.5 rounded-xl bg-white hover:bg-[#0F4C3A]/[0.06] border border-[#0B1F1A]/[0.08] transition-colors cursor-pointer flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#B8924A]">
                              {rel.pillar.roman}. {rel.pillar.shortName} · {rel.topic.code}
                            </div>
                            <div className="text-xs font-semibold text-[#10201B] leading-snug mt-0.5">
                              {rel.topic.title}
                            </div>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#0F4C3A] shrink-0 mt-1" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Key Terms Jump to Glossary */}
              <div className="bg-[#FDFCF9] rounded-2xl border border-[#0B1F1A]/[0.1] p-4 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#74827C]">
                  Termos-Chave (clica para abrir no Glossário)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resolvedTopic.topic.keyTerms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => onJumpToGlossaryTerm(term.split(' ')[0])}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white hover:bg-[#0B1F1A] text-[#283631] hover:text-[#F6F3EC] border border-[#0B1F1A]/[0.1] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
