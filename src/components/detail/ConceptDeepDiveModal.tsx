import React, { useEffect } from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  GitCompare,
  History,
  Layers,
  Lightbulb,
  ListChecks,
  Tag,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { useLearningState } from '../../hooks/useLearningState';
import type { Concept } from '../../types/schema';
import { MasteryControl } from '../common/MasteryControl';
import { RichText } from '../common/RichText';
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/55 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-[0_32px_80px_-20px_rgba(17,17,16,0.45)] border border-black/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Whisper-thin Domain Hairline */}
        <div className="h-[3px] w-full shrink-0" style={{ backgroundColor: domain.color }} />

        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-black/[0.08] bg-[#FAFAF8]/80 space-y-3.5 shrink-0">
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

          <MasteryControl
            status={getMastery(concept.id)}
            onChangeStatus={(next) => setConceptMastery(concept.id, next)}
            isBookmarked={isConceptBookmarked(concept.id)}
            onToggleBookmark={() => toggleConceptBookmark(concept.id)}
          />
        </div>

        {/* Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Signature Obsidian Key Takeaway Plate */}
          {concept.keyTakeaway && (
            <div className="rounded-2xl bg-[#121211] text-[#FAFAF8] p-5 border-l-2 border-[#C9A86A]">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#C9A86A] mb-1">
                Ideia-Chave para Memorizar
              </div>
              <div className="text-[14px] text-[#EDEBE4] leading-relaxed">
                <RichText text={concept.keyTakeaway} />
              </div>
            </div>
          )}

          {/* Interactive Under-the-Hood Visual Technical Anatomy */}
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

          {/* Core Explanation + Analogy Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#111110]" />
                Explicação Detalhada
              </h3>
              <div className="text-[14px] text-[#2A2926] leading-[1.7]">
                <RichText text={concept.shortDescription} />
              </div>
              <div className="text-[14px] text-[#3F3E3A] leading-[1.7]">
                <RichText text={concept.deepDive} />
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/35 p-4">
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#7D5B1C] mb-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Analogia do Mundo Real
                </div>
                <div className="text-xs text-[#4A3712] leading-[1.65]">
                  <RichText text={concept.businessAnalogy} />
                </div>
              </div>

              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-4">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#63625C] mb-1.5">
                  Porque existe · Porque é assim
                </div>
                <div className="text-xs text-[#3F3E3A] leading-[1.65]">
                  <RichText text={concept.whyItExists} />
                </div>
              </div>
            </div>
          </div>

          {/* Step by Step + Historical Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                Exemplos Reais &amp; Banca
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
          </div>

          {/* Direct Comparisons */}
          {concept.comparisons.length > 0 && (
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2 mb-3">
                <GitCompare className="w-3.5 h-3.5 text-[#111110]" />
                Comparações Diretas &amp; Quando Escolher
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {concept.comparisons.map((cmp, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-black/[0.08] bg-[#FAFAF8] p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-semibold text-[#111110]">
                          vs. {cmp.targetName}
                        </span>
                        {cmp.targetConceptId && knowledgeGraph.getConcept(cmp.targetConceptId) && (
                          <button
                            type="button"
                            onClick={() => onNavigateConcept(cmp.targetConceptId!)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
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
          )}

          {/* Vendor & Product Implementations */}
          {concept.vendorMappings.length > 0 && (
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
          )}

          {/* Full Relational Connections */}
          <div>
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-3">
              Mapa de Relações Diretas ({neighbors.length} ligações verificadas)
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
                    <div className="text-xs font-semibold text-[#111110]">
                      {n.otherConcept.name}
                    </div>
                    <div className="text-[11px] text-[#63625C] mt-0.5 line-clamp-2">
                      {n.relation.explanation}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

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
  );
};
