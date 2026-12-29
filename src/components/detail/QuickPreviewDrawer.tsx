import React from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  Gauge,
  HelpCircle,
  Lightbulb,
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

  return (
    <aside className="atlas-fade fixed inset-0 z-40 md:static md:inset-auto md:z-20 w-full md:w-[410px] lg:w-[440px] h-full bg-white md:border-l border-black/[0.08] flex flex-col shadow-[0_0_40px_rgba(17,17,16,0.14)] md:shadow-[0_0_40px_rgba(17,17,16,0.08)] shrink-0">
      {/* Header */}
      <div className="p-5 border-b border-black/[0.07] space-y-3 bg-[#FAFAF8]/70">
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
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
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

        {/* Key Takeaway — Obsidian & Brass Editorial Plate */}
        {concept.keyTakeaway && (
          <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A]">
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C9A86A] mb-1">
              Ideia-Chave para Reter
            </div>
            <div className="text-[12.5px] text-[#EDEBE4] leading-relaxed">
              <RichText text={concept.keyTakeaway} />
            </div>
          </div>
        )}

        {/* Production Metrics Strip (prioritized in Engineering & Architecture lenses) */}
        {lens !== 'essential' && productionMetrics.length > 0 && (
          <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#63625C]">
              <Gauge className="w-3.5 h-3.5 text-[#C9A86A]" />
              Ordens de Grandeza em Produção
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {productionMetrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-baseline justify-between gap-2 text-xs bg-white px-2.5 py-1.5 rounded-lg border border-black/[0.06]"
                >
                  <span className="text-[#4A4944] truncate">{m.label}</span>
                  <span className="font-mono font-semibold tabular-nums text-[#111110] shrink-0">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* O que é? */}
        <div>
          <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-1.5">
            O que é?
          </h4>
          <div className="text-[13px] text-[#2A2926] leading-[1.65]">
            <RichText text={concept.shortDescription} />
          </div>
        </div>

        {/* Essential Lens puts Analogy front & center; Engineering highlights Failure Mode preview */}
        {lens === 'essential' && (
          <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/30 p-4">
            <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Analogia do Mundo Real
            </div>
            <div className="text-[12.5px] text-[#4A3712] leading-[1.65]">
              <RichText text={concept.businessAnalogy} />
            </div>
          </div>
        )}

        {/* Failure Mode Highlight in Engineering Lens */}
        {lens === 'engineering' && failureModes.length > 0 && (
          <div className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-rose-800">
              <AlertTriangle className="w-3.5 h-3.5" />
              Como Parte em Produção ({failureModes.length})
            </div>
            <div className="text-xs font-semibold text-rose-950 leading-snug">
              <RichText text={failureModes[0].symptom} />
            </div>
            <div className="text-[11.5px] text-rose-900/90 leading-relaxed">
              <strong>Mitigação:</strong> <RichText text={failureModes[0].mitigation} />
            </div>
          </div>
        )}

        {/* Architecture Lens highlights First Comparison / Trade-off */}
        {lens === 'architecture' && concept.comparisons.length > 0 && (
          <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/35 p-4 space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C]">
              Trade-Off de Decisão · vs. {concept.comparisons[0].targetName}
            </div>
            <div className="text-[12px] text-[#3F3E3A] leading-relaxed">
              <RichText text={concept.comparisons[0].whenToUse} />
            </div>
          </div>
        )}

        {/* Porque existe / Porque é assim? */}
        <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-4">
          <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] mb-1.5">
            Porque existe · Porque é assim
          </h4>
          <div className="text-[12.5px] text-[#3F3E3A] leading-[1.65]">
            <RichText text={concept.whyItExists} />
          </div>
        </div>

        {/* Analogy shown below in non-essential lenses */}
        {lens !== 'essential' && (
          <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/30 p-4">
            <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Analogia do Mundo Real
            </div>
            <div className="text-[12.5px] text-[#4A3712] leading-[1.65]">
              <RichText text={concept.businessAnalogy} />
            </div>
          </div>
        )}

        {/* Granular Q&A Teaser */}
        {deepQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenDeepDive(concept)}
            className="w-full text-left rounded-xl bg-white hover:bg-[#FAFAF8] border border-black/[0.1] p-3.5 space-y-1 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C]">
              <span className="inline-flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A]" />
                Dúvidas ao Detalhe ({deepQuestions.length})
              </span>
              <span className="text-[#63625C]">Abrir →</span>
            </div>
            <div className="text-xs font-medium text-[#111110] line-clamp-2">
              <RichText text={deepQuestions[0].question} />
            </div>
          </button>
        )}

        {/* Vendor Implementations Preview */}
        {concept.vendorMappings.length > 0 && (
          <div>
            <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2">
              Players &amp; Tecnologias Reais ({concept.vendorMappings.length})
            </h4>
            <div className="space-y-1.5">
              {concept.vendorMappings.map((vm, idx) => (
                <div
                  key={`${vm.vendorId}-${idx}`}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.07] bg-[#FAFAF8]/80"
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

        {/* Related Concepts */}
        <div>
          <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2">
            Conceitos Relacionados ({neighbors.length})
          </h4>
          <div className="space-y-1.5">
            {outgoing.map((n) => (
              <button
                key={n.relation.id}
                type="button"
                onClick={() => onSelectConcept(n.otherConcept.id)}
                className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-black/[0.07] hover:border-black/[0.2] hover:bg-[#FAFAF8] transition-all cursor-pointer group"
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
                className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border border-black/[0.07] hover:border-black/[0.2] hover:bg-[#FAFAF8] transition-all cursor-pointer group"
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

        {/* Clickable Tags */}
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
    </aside>
  );
};
