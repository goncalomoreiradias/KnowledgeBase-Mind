import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  Gauge,
  GitCompare,
  HelpCircle,
  History,
  Layers,
  Lightbulb,
  ListChecks,
  Tag,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { getConceptProductionData } from '../../data/productionEnrichment';
import { useLearningState } from '../../hooks/useLearningState';
import { useSeniorityLens } from '../../hooks/useSeniorityLens';
import type { Concept, ConceptDeepQuestion } from '../../types/schema';
import { MasteryControl } from '../common/MasteryControl';
import { RichText } from '../common/RichText';
import { LENS_META } from '../common/seniorityLensMeta';
import { SeniorityLensSwitch } from '../common/SeniorityLensSwitch';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';
import { TechnicalAnatomyVisualizer } from './TechnicalAnatomyVisualizer';

interface ConceptDeepDiveModalProps {
  concept: Concept;
  onClose: () => void;
  onNavigateConcept: (conceptId: string) => void;
  onExploreMindMap: (conceptId: string) => void;
  onSearchTag: (tag: string) => void;
  onOpenSubmap?: (submapId: string) => void;
}

const Q_LEVEL_BADGE: Record<'Júnior' | 'Sénior' | 'Staff', string> = {
  Júnior: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Sénior: 'bg-blue-50 text-blue-900 border-blue-200',
  Staff: 'bg-[#121211] text-[#C9A86A] border-[#121211]',
};

export const ConceptDeepDiveModal: React.FC<ConceptDeepDiveModalProps> = ({
  concept,
  onClose,
  onNavigateConcept,
  onExploreMindMap,
  onSearchTag,
  onOpenSubmap,
}) => {
  const domain = knowledgeGraph.getDomain(concept.domainId)!;
  const neighbors = knowledgeGraph.getNeighbors(concept.id);
  const { getMastery, setConceptMastery, isConceptBookmarked, toggleConceptBookmark } =
    useLearningState();
  const { lens, setLens } = useSeniorityLens();
  const { failureModes, deepQuestions, productionMetrics } = getConceptProductionData(concept);
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  // Reset accordion to first question when lens or concept changes (render-time sync, zero effect setState)
  const [lastScopeKey, setLastScopeKey] = useState(`${concept.id}:${lens}`);
  const currentScopeKey = `${concept.id}:${lens}`;
  if (lastScopeKey !== currentScopeKey) {
    setLastScopeKey(currentScopeKey);
    setOpenQuestionIdx(0);
  }

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lens, concept.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const activeLensMeta = LENS_META[lens];
  const ActiveLensIcon = activeLensMeta.icon;

  // Order deep questions specifically to match active lens seniority
  const sortQuestionsForLens = (qs: ConceptDeepQuestion[]): ConceptDeepQuestion[] => {
    const order: Record<'Júnior' | 'Sénior' | 'Staff', number> =
      lens === 'essential'
        ? { Júnior: 0, Sénior: 1, Staff: 2 }
        : lens === 'engineering'
          ? { Sénior: 0, Staff: 1, Júnior: 2 }
          : { Staff: 0, Sénior: 1, Júnior: 2 };
    return [...qs].sort((a, b) => order[a.level] - order[b.level]);
  };

  const orderedQuestions = sortQuestionsForLens(deepQuestions);

  const metricsSection = productionMetrics.length > 0 && (
    <div className="rounded-2xl border border-black/[0.09] bg-[#FAFAF8] p-4 sm:p-5 space-y-3">
      <div className="text-[10.5px] font-mono uppercase tracking-[0.15em] text-[#63625C] flex items-center gap-1.5">
        <Gauge className="w-3.5 h-3.5 text-[#C9A86A]" />
        <span>Ordens de Grandeza &amp; Métricas Reais de Produção</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {productionMetrics.map((m) => (
          <div key={m.label} className="rounded-xl bg-white border border-black/[0.07] p-3">
            <div className="font-mono text-base font-semibold tabular-nums text-[#111110]">
              {m.value}
            </div>
            <div className="text-xs font-medium text-[#3F3E3A] mt-0.5">{m.label}</div>
            {m.note && <div className="text-[11px] text-[#8C8A82] mt-0.5">{m.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );

  const failureModesSection = failureModes.length > 0 && (
    <div className="rounded-2xl border border-rose-200/90 bg-rose-50/45 p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-rose-900 flex items-center gap-2 font-semibold">
          <AlertTriangle className="w-4 h-4 text-rose-600" />
          Como Parte em Produção · Failure Modes &amp; Debugging ({failureModes.length})
        </h3>
      </div>
      <div className="space-y-3">
        {failureModes.map((fm, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white border border-rose-200/75 p-4 space-y-2 shadow-2xs"
          >
            <div className="text-[13px] font-semibold text-rose-950 leading-snug">
              Sintoma: <RichText text={fm.symptom} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed pt-1 border-t border-rose-100">
              <div className="text-[#4A3B3B]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-rose-700 block mb-0.5">
                  Causa Raiz
                </span>
                <RichText text={fm.rootCause} />
              </div>
              <div className="text-[#1F3A32]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 block mb-0.5">
                  Mitigação &amp; Diagnóstico
                </span>
                <RichText text={fm.mitigation} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDeepQuestionsSection = (title: string) =>
    orderedQuestions.length > 0 && (
      <div className="space-y-3">
        <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2">
          <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
          {title} ({orderedQuestions.length})
        </h3>
        <div className="space-y-2">
          {orderedQuestions.map((dq, idx) => {
            const isOpen = openQuestionIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen ? 'bg-white border-[#111110]/30 shadow-xs' : 'bg-[#FAFAF8] border-black/[0.08]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenQuestionIdx(isOpen ? null : idx)}
                  className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1 min-w-0">
                    <span
                      className={`inline-block text-[9.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                        Q_LEVEL_BADGE[dq.level]
                      }`}
                    >
                      Nível {dq.level}
                    </span>
                    <div className="text-[13.5px] font-semibold text-[#111110] leading-snug">
                      <RichText text={dq.question} />
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#63625C] shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-black/[0.06] text-[13px] text-[#2A2926] leading-[1.7]">
                    <RichText text={dq.answer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );

  const comparisonsSection = concept.comparisons.length > 0 && (
    <div>
      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] flex items-center gap-2 mb-3 font-semibold">
        <GitCompare className="w-3.5 h-3.5 text-[#9A6E24]" />
        Comparações Diretas &amp; Matriz de Decisão ({concept.comparisons.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {concept.comparisons.map((cmp, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[#C9A86A]/35 bg-[#FBF8F1]/65 p-4 flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-[#111110]">vs. {cmp.targetName}</span>
                {cmp.targetConceptId && knowledgeGraph.getConcept(cmp.targetConceptId) && (
                  <button
                    type="button"
                    onClick={() => onNavigateConcept(cmp.targetConceptId!)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7D5B1C] hover:text-[#111110] cursor-pointer"
                  >
                    Ver conceito <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="text-xs text-[#3F3E3A] leading-relaxed mb-2">
                <RichText text={cmp.difference} />
              </div>
            </div>
            <div className="text-[11.5px] text-[#2A2926] bg-white rounded-xl px-3 py-2 border border-black/[0.07]">
              <strong className="font-semibold text-[#111110]">Quando usar:</strong>{' '}
              <RichText text={cmp.whenToUse} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const anatomySection = (
    <TechnicalAnatomyVisualizer
      concept={concept}
      onOpenSubmap={
        onOpenSubmap
          ? (submapId) => {
              onClose();
              onOpenSubmap(submapId);
            }
          : undefined
      }
    />
  );

  const howItWorksCard = (
    <div className="rounded-2xl border border-black/[0.08] p-5 bg-white">
      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2 mb-3.5">
        <ListChecks className="w-3.5 h-3.5 text-[#111110]" />
        Como Funciona Passo a Passo
      </h3>
      <ol className="space-y-3">
        {concept.howItWorks.map((step, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-[12.5px] text-[#2A2926] leading-relaxed"
          >
            <span className="font-mono text-[10.5px] font-semibold text-[#63625C] w-5 h-5 rounded-md bg-[#FAFAF8] border border-black/[0.08] flex items-center justify-center shrink-0 mt-0.5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <RichText text={step} />
          </li>
        ))}
      </ol>
    </div>
  );

  const historyAndExamplesCard = (
    <div className="rounded-2xl border border-black/[0.08] p-5 bg-[#FAFAF8]">
      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2 mb-2.5">
        <History className="w-3.5 h-3.5 text-[#111110]" />
        Contexto Histórico &amp; Evolução
      </h3>
      <div className="text-[12.5px] text-[#3F3E3A] leading-[1.65] mb-5">
        <RichText text={concept.historicalContext} />
      </div>

      <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] flex items-center gap-1.5 mb-2">
        <Building2 className="w-3.5 h-3.5" />
        Exemplos Reais &amp; Produção
      </h4>
      <ul className="space-y-1.5">
        {concept.realWorldExamples.map((ex, i) => (
          <li
            key={i}
            className="text-xs text-[#3F3E3A] leading-relaxed flex items-start gap-2"
          >
            <span className="text-[#C9A86A] font-bold">·</span>
            <RichText text={ex} />
          </li>
        ))}
      </ul>
    </div>
  );

  const vendorsSection = concept.vendorMappings.length > 0 && (
    <div>
      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-3">
        Vendors &amp; Produtos Reais no Mercado (Agnóstico → Concreto)
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {concept.vendorMappings.map((vm, i) => (
          <div
            key={`${vm.vendorId}-${i}`}
            className="flex items-center gap-3 p-3 rounded-xl border border-black/[0.08] bg-white hover:border-black/[0.18] transition-colors"
          >
            <VendorLogo vendorId={vm.vendorId} size={32} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#111110] truncate">
                  {vm.productName}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FAFAF8] border border-black/[0.07] text-[#63625C] shrink-0">
                  {vm.cloudOrOnPrem}
                </span>
              </div>
              <div className="text-[11px] text-[#63625C] mt-0.5">
                {vm.vendorName} — {vm.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const relationsSection = (
    <div>
      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-3">
        Mapa de Relações Diretas &amp; Fronteiras ({neighbors.length} ligações verificadas)
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {neighbors.map((n) => {
          const otherDomain = knowledgeGraph.getDomain(n.otherConcept.domainId)!;
          return (
            <button
              key={n.relation.id}
              type="button"
              onClick={() => onNavigateConcept(n.otherConcept.id)}
              className="text-left p-3.5 rounded-xl border border-black/[0.08] hover:border-[#111110]/30 hover:bg-[#FAFAF8] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#63625C]">
                  {n.direction === 'outgoing' ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A86A]" />
                  ) : (
                    <ArrowDownLeft className="w-3.5 h-3.5 text-[#63625C]" />
                  )}
                  {n.relation.label}
                </span>
                <span
                  className="text-[9.5px] font-mono uppercase tracking-wider"
                  style={{ color: otherDomain.color }}
                >
                  {otherDomain.shortName}
                </span>
              </div>
              <div className="text-xs font-semibold text-[#111110]">{n.otherConcept.name}</div>
              <div className="text-[11px] text-[#63625C] mt-0.5 line-clamp-2">
                {n.relation.explanation}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/55 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-[0_32px_80px_-20px_rgba(17,17,16,0.45)] border border-black/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dynamic Top Hairline reflecting active lens */}
        <div
          className="h-[3.5px] w-full shrink-0 transition-colors duration-300"
          style={{ backgroundColor: activeLensMeta.accentHex }}
        />

        {/* Modal Header */}
        <div className="px-6 py-4 sm:py-5 border-b border-black/[0.08] bg-[#FAFAF8]/85 space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: `${domain.color}10`,
                  borderColor: `${domain.color}28`,
                  color: domain.color,
                }}
              >
                <ConceptIcon name={concept.icon} className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1 text-[10.5px] font-mono">
                  <span
                    className="uppercase tracking-[0.14em] font-medium"
                    style={{ color: domain.color }}
                  >
                    {domain.name}
                  </span>
                  <span className="text-[#D4D1C7]">·</span>
                  <span className="text-[#63625C]">{concept.paradigm}</span>
                  <span className="text-[#D4D1C7]">·</span>
                  <span className="text-[#8C8A82]">Nível {concept.level}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-[30px] font-normal text-[#111110] leading-tight">
                  {concept.name}
                </h2>
                {concept.aliases.length > 0 && (
                  <p className="text-xs text-[#63625C] mt-1">
                    Também conhecido por:{' '}
                    <span className="font-medium text-[#111110]">
                      {concept.aliases.join(' · ')}
                    </span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMindMap(concept.id);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-black/[0.03] text-[#111110] text-xs font-medium border border-black/[0.1] transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-[#63625C]" />
                Abrir no Mind-Map
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] transition-colors cursor-pointer"
                aria-label="Fechar detalhe"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <SeniorityLensSwitch lens={lens} onChange={setLens} />
            <MasteryControl
              status={getMastery(concept.id)}
              onChangeStatus={(next) => setConceptMastery(concept.id, next)}
              isBookmarked={isConceptBookmarked(concept.id)}
              onToggleBookmark={() => toggleConceptBookmark(concept.id)}
              compact
            />
          </div>
        </div>

        {/* Scrollable Editorial Body — Distinct Curated Perspective Per Lens */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto px-6 py-6">
          <div key={`${concept.id}-${lens}`} className="atlas-lens-enter space-y-6">
            {/* Explicit Lens Perspective Banner */}
            <div
              className={`rounded-2xl border px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${activeLensMeta.ribbonClass}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/75 border border-black/[0.08] flex items-center justify-center shrink-0">
                  <ActiveLensIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] font-semibold">
                    {activeLensMeta.headline}
                  </div>
                  <p className="text-xs opacity-85 mt-0.5">{activeLensMeta.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {lens === 'essential' && (
                  <>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      Sem Jargão
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      {concept.howItWorks.length} Passos
                    </span>
                  </>
                )}
                {lens === 'engineering' && (
                  <>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      Raio-X Wire-Level
                    </span>
                    {failureModes.length > 0 && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border bg-rose-100/80 text-rose-900 border-rose-300">
                        {failureModes.length} Falhas Prod
                      </span>
                    )}
                  </>
                )}
                {lens === 'architecture' && (
                  <>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      {concept.comparisons.length} Trade-Offs
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      {concept.vendorMappings.length} Vendors
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${activeLensMeta.badgeClass}`}>
                      {neighbors.length} Fronteiras
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* ═══════════════ LENS 1: ESSENCIAL (Júnior / PM) ═══════════════ */}
            {lens === 'essential' && (
              <>
                {concept.keyTakeaway && (
                  <div className="rounded-2xl bg-[#0F241D] text-[#FAFAF8] p-5 border-l-2 border-[#34D399]">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#6EE7B7] mb-1">
                      Ideia-Chave para Memorizar
                    </div>
                    <div className="text-[14px] text-[#ECFDF5] leading-relaxed">
                      <RichText text={concept.keyTakeaway} inverted />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F6B4E] flex items-center gap-2 mb-2 font-semibold">
                        <Layers className="w-3.5 h-3.5" />
                        O que é na Prática (Sem Jargão)
                      </h3>
                      <div className="text-[14.5px] text-[#1F1F1D] leading-[1.75]">
                        <RichText text={concept.shortDescription} />
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4">
                      <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#63625C] mb-1.5">
                        Porque existe · Que problema veio resolver
                      </div>
                      <div className="text-[13px] text-[#2A2926] leading-[1.68]">
                        <RichText text={concept.whyItExists} />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FBF8F1] border border-[#C9A86A]/40 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#7D5B1C] mb-2 font-semibold">
                        <Lightbulb className="w-4 h-4" />
                        Analogia do Mundo Real
                      </div>
                      <div className="text-[13px] text-[#4A3712] leading-[1.7]">
                        <RichText text={concept.businessAnalogy} />
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#C9A86A]/25 text-[11px] text-[#7D5B1C]">
                      Usa esta analogia para explicar <strong>{concept.shortName}</strong> a qualquer pessoa de negócio.
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {howItWorksCard}
                  {historyAndExamplesCard}
                </div>

                {renderDeepQuestionsSection('Dúvidas Frequentes para Consolidar')}

                {/* Bottom Lens Progression Bar */}
                <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-[#4A4944]">
                    Domina os fundamentos? Desce aos <strong>internals e falhas em produção</strong> ou sobe às{' '}
                    <strong>decisões de arquitetura</strong>.
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setLens('engineering')}
                      className="px-3.5 py-2 rounded-xl bg-[#172554] hover:bg-[#1E3A8A] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      Abrir Engenharia <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLens('architecture')}
                      className="px-3.5 py-2 rounded-xl bg-[#121211] hover:bg-[#2A2926] text-[#FAFAF8] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      Abrir Arquitetura <ArrowRight className="w-3.5 h-3.5 text-[#C9A86A]" />
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ═══════════════ LENS 2: ENGENHARIA (Mid / Sénior) ═══════════════ */}
            {lens === 'engineering' && (
              <>
                {metricsSection}

                {anatomySection}

                {failureModesSection}

                <div className="rounded-2xl border border-blue-200/75 bg-[#F8FAFC] p-5 space-y-2.5">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#172554] flex items-center gap-2 font-semibold">
                    <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    Deep Dive Técnico &amp; Mecânica Interna
                  </h3>
                  <div className="text-[13.5px] text-[#1E293B] leading-[1.75]">
                    <RichText text={concept.deepDive} />
                  </div>
                </div>

                {howItWorksCard}

                {renderDeepQuestionsSection('Dúvidas de Engenharia, Performance & Debugging')}

                <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-[#4A4944]">
                    Precisas de justificar esta escolha num RFC ou comparar contra alternativas?
                  </div>
                  <button
                    type="button"
                    onClick={() => setLens('architecture')}
                    className="px-3.5 py-2 rounded-xl bg-[#121211] hover:bg-[#2A2926] text-[#FAFAF8] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
                  >
                    Mudar para Lente Arquitetura <ArrowRight className="w-3.5 h-3.5 text-[#C9A86A]" />
                  </button>
                </div>
              </>
            )}

            {/* ═══════════════ LENS 3: ARQUITETURA (Staff / CTO) ═══════════════ */}
            {lens === 'architecture' && (
              <>
                {concept.keyTakeaway && (
                  <div className="rounded-2xl bg-[#121211] text-[#FAFAF8] p-5 border-l-2 border-[#C9A86A]">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#C9A86A] mb-1">
                      Princípio de Arquitetura
                    </div>
                    <div className="text-[14px] text-[#EDEBE4] leading-relaxed">
                      <RichText text={concept.keyTakeaway} inverted />
                    </div>
                  </div>
                )}

                {comparisonsSection}

                {metricsSection}

                {vendorsSection}

                {relationsSection}

                {renderDeepQuestionsSection('Perguntas de Design Review (Staff / Principal)')}

                {historyAndExamplesCard}

                <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-[#4A4944]">
                    Queres inspecionar payloads wire-level e failure modes reais em produção?
                  </div>
                  <button
                    type="button"
                    onClick={() => setLens('engineering')}
                    className="px-3.5 py-2 rounded-xl bg-[#172554] hover:bg-[#1E3A8A] text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
                  >
                    Mudar para Lente Engenharia <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD]" />
                  </button>
                </div>
              </>
            )}

            {/* Clickable Tags */}
            <div className="pt-3 border-t border-black/[0.07] flex flex-wrap items-center gap-2">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-1 mr-1">
                <Tag className="w-3 h-3" /> Tags
              </span>
              {concept.tags.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSearchTag(t);
                  }}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-black/[0.04] hover:bg-[#111110] hover:text-[#FAFAF8] text-[#63625C] transition-colors cursor-pointer"
                >
                  #{t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
