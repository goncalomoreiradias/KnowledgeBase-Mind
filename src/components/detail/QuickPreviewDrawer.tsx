import React from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  Lightbulb,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import type { Concept } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';
import { RichText } from '../common/RichText';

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

  return (
    <aside className="w-full sm:w-[400px] lg:w-[430px] h-full bg-white border-l border-slate-200 flex flex-col shadow-xl z-20 shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${domain.color}14`,
              borderColor: `${domain.color}30`,
              color: domain.color,
            }}
          >
            <ConceptIcon name={concept.icon} className="w-5.5 h-5.5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className="text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{ backgroundColor: `${domain.color}16`, color: domain.color }}
              >
                {domain.shortName}
              </span>
              <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                {concept.paradigm}
              </span>
              <span className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                {concept.level}
              </span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900 leading-snug">
              {concept.name}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Fechar pré-visualização"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Primary Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenDeepDive(concept)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Explicação Completa
          </button>
          <button
            type="button"
            onClick={() => onExploreMindMap(concept.id)}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            Mind-Map & Drill-Down
          </button>
        </div>

        {/* O que é? */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            O que é?
          </h4>
          <div className="text-[13px] text-slate-700 leading-relaxed">
            <RichText text={concept.shortDescription} />
          </div>
        </div>

        {/* Porque existe / Porque é assim? */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
          <h4 className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Porque existe / Porque é assim?
          </h4>
          <div className="text-[12.5px] text-slate-600 leading-relaxed">
            <RichText text={concept.whyItExists} />
          </div>
        </div>

        {/* Business Analogy */}
        <div className="rounded-xl bg-amber-50/85 border border-amber-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-1">
            <Lightbulb className="w-3.5 h-3.5" />
            Analogia do Mundo Real
          </div>
          <div className="text-[12.5px] text-amber-950/90 leading-relaxed">
            <RichText text={concept.businessAnalogy} />
          </div>
        </div>

        {/* Key Takeaway */}
        {concept.keyTakeaway && (
          <div className="rounded-xl bg-indigo-50/80 border border-indigo-200/70 p-3">
            <div className="text-xs font-semibold text-indigo-900 leading-relaxed">
              💡 <RichText text={concept.keyTakeaway} />
            </div>
          </div>
        )}

        {/* Vendor Implementations Preview */}
        {concept.vendorMappings.length > 0 && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Players & Tecnologias Reais ({concept.vendorMappings.length})
            </h4>
            <div className="space-y-1.5">
              {concept.vendorMappings.map((vm, idx) => (
                <div
                  key={`${vm.vendorId}-${idx}`}
                  className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-150 bg-slate-50/60"
                >
                  <VendorLogo vendorId={vm.vendorId} size={24} />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-slate-800 truncate">
                      {vm.productName}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{vm.role}</div>
                  </div>
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                    {vm.cloudOrOnPrem}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Concepts */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Conceitos Relacionados ({neighbors.length})
          </h4>
          <div className="space-y-1.5">
            {outgoing.map((n) => (
              <button
                key={n.relation.id}
                type="button"
                onClick={() => onSelectConcept(n.otherConcept.id)}
                className="w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/50 transition-colors cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold text-indigo-600 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" />
                    {n.relation.label}
                  </div>
                  <div className="text-xs font-bold text-slate-800 group-hover:text-indigo-900 truncate">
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
                className="w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-slate-200/80 hover:border-cyan-300 hover:bg-cyan-50/50 transition-colors cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold text-cyan-700 flex items-center gap-1">
                    <ArrowDownLeft className="w-3 h-3" />
                    Vem de · {n.relation.label}
                  </div>
                  <div className="text-xs font-bold text-slate-800 group-hover:text-cyan-950 truncate">
                    {n.otherConcept.name}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Clickable Tags */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            Tags de Pesquisa
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {concept.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSearchTag(tag)}
                className="text-[11px] font-medium px-2 py-1 rounded-md bg-slate-100 hover:bg-indigo-100 hover:text-indigo-800 text-slate-600 transition-colors cursor-pointer"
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
