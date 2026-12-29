import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  Gauge,
  GitCompare,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Tag,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { getConceptProductionData } from '../../data/productionEnrichment';
import { getTechnicalAnatomy } from '../../data/technicalAnatomy';
import { useLearningState } from '../../hooks/useLearningState';
import { useSeniorityLens } from '../../hooks/useSeniorityLens';
import type { Concept } from '../../types/schema';
import { MasteryControl } from '../common/MasteryControl';
import { RichText } from '../common/RichText';
import { LENS_META } from '../common/seniorityLensMeta';
import { SeniorityLensSwitch } from '../common/SeniorityLensSwitch';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';

interface QuickPreviewDrawerProps {
  concept: Concept;
  onClose: () => void;
  onOpenDeepDive: (concept: Concept) => void;
  onSelectConcept: (conceptId: string) => void;
  onExploreMindMap: (conceptId: string) => void;
  onSearchTag: (tag: string) => void;
}

export const QuickPreviewDrawer: React.FC<QuickPreviewDrawerProps> = ({
  concept,
  onClose,
  onOpenDeepDive,
  onSelectConcept,
  onExploreMindMap,
  onSearchTag,
}) => {
  const domain = knowledgeGraph.getDomain(concept.domainId)!;
  const neighbors = knowledgeGraph.getNeighbors(concept.id);
  const outgoing = neighbors.filter((n) => n.direction === 'outgoing');
  const incoming = neighbors.filter((n) => n.direction === 'incoming');

  const { getMastery, setConceptMastery, isConceptBookmarked, toggleConceptBookmark } =
    useLearningState();
  const { lens, setLens } = useSeniorityLens();
  const hasDeepAnatomy = Boolean(getTechnicalAnatomy(concept.id));
  const { failureModes, deepQuestions, productionMetrics } = getConceptProductionData(concept);

  const bodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lens, concept.id]);

  const activeLensMeta = LENS_META[lens];
  const ActiveLensIcon = activeLensMeta.icon;

  // Sort questions so the most relevant level surfaces first per lens
  const engineeringQuestions = [
    ...deepQuestions.filter((q) => q.level === 'Sénior'),
    ...deepQuestions.filter((q) => q.level === 'Staff'),
    ...deepQuestions.filter((q) => q.level === 'Júnior'),
  ];
  const architectureQuestions = [
    ...deepQuestions.filter((q) => q.level === 'Staff'),
    ...deepQuestions.filter((q) => q.level === 'Sénior'),
    ...deepQuestions.filter((q) => q.level === 'Júnior'),
  ];

  return (
    <aside className="atlas-fade fixed inset-0 z-40 md:static md:inset-auto md:z-20 w-full md:w-[410px] lg:w-[440px] h-full bg-white md:border-l border-black/[0.08] flex flex-col shadow-[0_0_40px_rgba(17,17,16,0.14)] md:shadow-[0_0_40px_rgba(17,17,16,0.08)] shrink-0">
      {/* Accent bar responding dynamically to active lens */}
      <div
        className="h-[3px] w-full shrink-0 transition-colors duration-300"
        style={{ backgroundColor: activeLensMeta.accentHex }}
      />

      {/* Header */}
      <div className="p-5 border-b border-black/[0.07] space-y-3 bg-[#FAFAF8]/80 shrink-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: `${domain.color}10`,
                borderColor: `${domain.color}28`,
                color: domain.color,
              }}
            >
              <ConceptIcon name={concept.icon} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span
                  className="text-[10px] font-mono font-medium uppercase tracking-[0.12em]"
                  style={{ color: domain.color }}
                >
                  {domain.shortName}
                </span>
                <span className="text-[#D4D1C7]">·</span>
                <span className="text-[10px] font-mono text-[#63625C]">{concept.paradigm}</span>
                <span className="text-[#D4D1C7]">·</span>
                <span className="text-[10px] font-mono text-[#8C8A82]">{concept.level}</span>
              </div>
              <h3 className="font-editorial text-[21px] font-normal text-[#111110] leading-tight">
                {concept.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] transition-colors cursor-pointer"
            aria-label="Fechar pré-visualização"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Multi-Seniority Depth Lens Switch */}
        <SeniorityLensSwitch lens={lens} onChange={setLens} compact />

        {/* Active Memory Mastery + Bookmark Strip */}
        <MasteryControl
          status={getMastery(concept.id)}
          onChangeStatus={(next) => setConceptMastery(concept.id, next)}
          isBookmarked={isConceptBookmarked(concept.id)}
          onToggleBookmark={() => toggleConceptBookmark(concept.id)}
          compact
        />
      </div>

      {/* Scrollable Body */}
      <div ref={bodyRef} className="flex-1 overflow-y-auto p-5 space-y-4">
        {/* Primary Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenDeepDive(concept)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#C9A86A]" />
            {hasDeepAnatomy ? 'Raio-X & Detalhe' : 'Explicação Completa'}
          </button>
          <button
            type="button"
            onClick={() => onExploreMindMap(concept.id)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.04] border border-black/[0.1] text-[#111110] text-xs font-medium transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#63625C]" />
            Mind-Map &amp; Drill-Down
          </button>
        </div>

        {/* Animated Lens-Specific View Container */}
        <div key={`${concept.id}-${lens}`} className="atlas-lens-enter space-y-4">
          {/* Lens Mode Ribbon */}
          <div className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 ${activeLensMeta.ribbonClass}`}>
            <ActiveLensIcon className="w-4 h-4 shrink-0 mt-0.5 opacity-85" />
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-[0.13em] font-semibold">
                {activeLensMeta.headline}
              </div>
              <p className="text-[11.5px] opacity-85 leading-snug mt-0.5">
                {activeLensMeta.description}
              </p>
            </div>
          </div>

          {/* ═══════════════ LENS 1: ESSENCIAL (Júnior / PM) ═══════════════ */}
          {lens === 'essential' && (
            <>
              {concept.keyTakeaway && (
                <div className="rounded-xl bg-[#0F241D] text-[#FAFAF8] p-4 border-l-2 border-[#34D399]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#6EE7B7] mb-1">
                    Ideia-Chave para Reter
                  </div>
                  <div className="text-[12.5px] text-[#ECFDF5] leading-relaxed">
                    <RichText text={concept.keyTakeaway} inverted />
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#0F6B4E] mb-1.5">
                  O que é? (Sem Jargão)
                </h4>
                <div className="text-[13px] text-[#2A2926] leading-[1.65]">
                  <RichText text={concept.shortDescription} />
                </div>
              </div>

              <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/35 p-4">
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] mb-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Analogia do Mundo Real
                </div>
                <div className="text-[12.5px] text-[#4A3712] leading-[1.65]">
                  <RichText text={concept.businessAnalogy} />
                </div>
              </div>

              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-4">
                <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] mb-1.5">
                  Porque existe · Porque é assim
                </h4>
                <div className="text-[12.5px] text-[#3F3E3A] leading-[1.65]">
                  <RichText text={concept.whyItExists} />
                </div>
              </div>

              {concept.howItWorks.length > 0 && (
                <div className="rounded-xl border border-black/[0.07] bg-white p-4 space-y-2.5">
                  <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5 text-[#0F6B4E]" />
                    Como Funciona (Resumo)
                  </h4>
                  <ol className="space-y-2">
                    {concept.howItWorks.slice(0, 3).map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[12px] text-[#2A2926] leading-relaxed">
                        <span className="font-mono text-[10px] font-semibold text-[#0F6B4E] bg-emerald-50 border border-emerald-200 w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <RichText text={step} />
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Quick Lens Escalation */}
              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3 flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#63625C]">Queres detalhes técnicos ou falhas?</span>
                <button
                  type="button"
                  onClick={() => setLens('engineering')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#172554] hover:underline cursor-pointer shrink-0"
                >
                  Ir para Engenharia <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </>
          )}

          {/* ═══════════════ LENS 2: ENGENHARIA (Mid / Sénior) ═══════════════ */}
          {lens === 'engineering' && (
            <>
              {/* Production Metrics */}
              {productionMetrics.length > 0 && (
                <div className="rounded-xl bg-[#F8FAFC] border border-blue-200/70 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#1D4ED8] font-semibold">
                    <Gauge className="w-3.5 h-3.5" />
                    Ordens de Grandeza em Produção
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {productionMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-baseline justify-between gap-2 text-xs bg-white px-2.5 py-1.5 rounded-lg border border-blue-100"
                      >
                        <span className="text-[#334155] truncate">{m.label}</span>
                        <span className="font-mono font-semibold tabular-nums text-[#0F172A] shrink-0">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Failure Modes in Production */}
              {failureModes.length > 0 && (
                <div className="rounded-xl bg-rose-50/75 border border-rose-200/90 p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-rose-800 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Como Parte em Produção ({failureModes.length})
                  </div>
                  <div className="space-y-2.5">
                    {failureModes.map((fm, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-white border border-rose-200/70 p-3 space-y-1.5"
                      >
                        <div className="text-xs font-semibold text-rose-950 leading-snug">
                          <RichText text={fm.symptom} />
                        </div>
                        <div className="text-[11.5px] text-rose-900/90 leading-relaxed">
                          <strong className="text-rose-800">Causa:</strong> <RichText text={fm.rootCause} />
                        </div>
                        <div className="text-[11.5px] text-emerald-950 leading-relaxed">
                          <strong className="text-emerald-800">Mitigação:</strong>{' '}
                          <RichText text={fm.mitigation} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Deep Dive Technical Internals (exclusive to Engineering!) */}
              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#172554] font-semibold">
                  <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Deep Dive &amp; Mecânica Interna
                </div>
                <div className="text-[12.5px] text-[#2A2926] leading-[1.68]">
                  <RichText text={concept.deepDive} />
                </div>
              </div>

              {/* Wire-level X-ray CTA */}
              {hasDeepAnatomy && (
                <button
                  type="button"
                  onClick={() => onOpenDeepDive(concept)}
                  className="w-full rounded-xl bg-[#172554] hover:bg-[#1E3A8A] text-white px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium">
                    <Cpu className="w-4 h-4 text-[#93C5FD]" />
                    Abrir Raio-X Wire-Level (Payloads &amp; Logs)
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#93C5FD]" />
                </button>
              )}

              {/* Technical Q&A Teaser */}
              {engineeringQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenDeepDive(concept)}
                  className="w-full text-left rounded-xl bg-white hover:bg-[#FAFAF8] border border-blue-200/80 p-3.5 space-y-1 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#1D4ED8]">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Debugging &amp; Dúvidas ({engineeringQuestions.length})
                    </span>
                    <span>Abrir →</span>
                  </div>
                  <div className="text-xs font-medium text-[#111110] line-clamp-2">
                    <RichText text={engineeringQuestions[0].question} />
                  </div>
                </button>
              )}

              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3 flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#63625C]">Queres trade-offs e vendors?</span>
                <button
                  type="button"
                  onClick={() => setLens('architecture')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7D5B1C] hover:underline cursor-pointer shrink-0"
                >
                  Ir para Arquitetura <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </>
          )}

          {/* ═══════════════ LENS 3: ARQUITETURA (Staff / CTO) ═══════════════ */}
          {lens === 'architecture' && (
            <>
              {/* Direct Trade-Offs & Comparisons */}
              {concept.comparisons.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold flex items-center gap-1.5">
                    <GitCompare className="w-3.5 h-3.5" />
                    Trade-Offs de Decisão ({concept.comparisons.length})
                  </h4>
                  <div className="space-y-2">
                    {concept.comparisons.map((cmp, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/40 p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#111110]">
                            vs. {cmp.targetName}
                          </span>
                          {cmp.targetConceptId && knowledgeGraph.getConcept(cmp.targetConceptId) && (
                            <button
                              type="button"
                              onClick={() => onSelectConcept(cmp.targetConceptId!)}
                              className="text-[10.5px] font-mono text-[#7D5B1C] hover:underline cursor-pointer"
                            >
                              Ver nó →
                            </button>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[#3F3E3A] leading-relaxed">
                          <RichText text={cmp.difference} />
                        </div>
                        <div className="text-[11.5px] text-[#111110] bg-white/80 rounded-lg px-2.5 py-1.5 border border-[#C9A86A]/25">
                          <strong>Quando escolher:</strong> <RichText text={cmp.whenToUse} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Vendor Implementations */}
              {concept.vendorMappings.length > 0 && (
                <div>
                  <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2">
                    Ecossistema &amp; Vendors Reais ({concept.vendorMappings.length})
                  </h4>
                  <div className="space-y-1.5">
                    {concept.vendorMappings.map((vm, idx) => (
                      <div
                        key={`${vm.vendorId}-${idx}`}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.08] bg-[#FAFAF8]"
                      >
                        <VendorLogo vendorId={vm.vendorId} size={24} />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-[#111110] truncate">
                            {vm.productName}
                          </div>
                          <div className="text-[11px] text-[#63625C] truncate">{vm.role}</div>
                        </div>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white border border-black/[0.08] text-[#63625C] shrink-0">
                          {vm.cloudOrOnPrem}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Real-World Production Examples */}
              {concept.realWorldExamples.length > 0 && (
                <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-3.5 space-y-2">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#C9A86A]" />
                    Provas Reais Multi-Setor
                  </div>
                  <ul className="space-y-1.5">
                    {concept.realWorldExamples.slice(0, 3).map((ex, i) => (
                      <li key={i} className="text-[12px] text-[#3F3E3A] leading-relaxed flex items-start gap-2">
                        <span className="text-[#C9A86A] font-bold">·</span>
                        <RichText text={ex} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Concepts Graph Boundaries */}
              <div>
                <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2">
                  Fronteiras &amp; Ligações no Grafo ({neighbors.length})
                </h4>
                <div className="space-y-1.5">
                  {outgoing.map((n) => (
                    <button
                      key={n.relation.id}
                      type="button"
                      onClick={() => onSelectConcept(n.otherConcept.id)}
                      className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-black/[0.07] hover:border-black/[0.22] hover:bg-[#FAFAF8] transition-all cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-[#63625C] flex items-center gap-1">
                          <ArrowUpRight className="w-3 h-3 text-[#C9A86A]" />
                          {n.relation.label}
                        </div>
                        <div className="text-xs font-semibold text-[#111110] truncate mt-0.5">
                          {n.otherConcept.name}
                        </div>
                      </div>
                    </button>
                  ))}
                  {incoming.map((n) => (
                    <button
                      key={n.relation.id}
                      type="button"
                      onClick={() => onSelectConcept(n.otherConcept.id)}
                      className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-black/[0.07] hover:border-black/[0.22] hover:bg-[#FAFAF8] transition-all cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-[#8C8A82] flex items-center gap-1">
                          <ArrowDownLeft className="w-3 h-3 text-[#63625C]" />
                          Vem de · {n.relation.label}
                        </div>
                        <div className="text-xs font-semibold text-[#111110] truncate mt-0.5">
                          {n.otherConcept.name}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Staff Q&A Teaser */}
              {architectureQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenDeepDive(concept)}
                  className="w-full text-left rounded-xl bg-white hover:bg-[#FAFAF8] border border-[#C9A86A]/45 p-3.5 space-y-1 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C]">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
                      Pergunta de Design Review ({architectureQuestions.length})
                    </span>
                    <span>Abrir →</span>
                  </div>
                  <div className="text-xs font-medium text-[#111110] line-clamp-2">
                    <RichText text={architectureQuestions[0].question} />
                  </div>
                </button>
              )}
            </>
          )}

          {/* Clickable Tags (shared compact footer) */}
          <div className="pt-2 border-t border-black/[0.07]">
            <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2 flex items-center gap-1">
              <Tag className="w-3 h-3" />
              Tags de Pesquisa
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {concept.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSearchTag(tag)}
                  className="text-[11px] font-mono px-2 py-1 rounded-md bg-black/[0.04] hover:bg-[#111110] hover:text-[#FAFAF8] text-[#63625C] transition-colors cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
