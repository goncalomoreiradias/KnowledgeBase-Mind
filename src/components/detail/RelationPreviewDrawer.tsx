import React from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Link2,
  Sparkles,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { RELATION_TYPE_META } from '../../engine/graphEngine';
import type { ConceptRelation } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';
import { RichText } from '../common/RichText';

interface RelationPreviewDrawerProps {
  relation: ConceptRelation;
  onClose: () => void;
  onSelectConcept: (conceptId: string) => void;
  onExploreMindMap: (conceptId: string) => void;
}

export const RelationPreviewDrawer: React.FC<RelationPreviewDrawerProps> = ({
  relation,
  onClose,
  onSelectConcept,
  onExploreMindMap,
}) => {
  const source = knowledgeGraph.getConcept(relation.sourceId);
  const target = knowledgeGraph.getConcept(relation.targetId);
  const relatedConcept = relation.relatedConceptId
    ? knowledgeGraph.getConcept(relation.relatedConceptId)
    : undefined;
  const meta = RELATION_TYPE_META[relation.type];

  if (!source || !target) return null;

  const sourceDomain = knowledgeGraph.getDomain(source.domainId)!;
  const targetDomain = knowledgeGraph.getDomain(target.domainId)!;

  return (
    <aside className="w-full sm:w-[400px] lg:w-[430px] h-full bg-white border-l border-slate-200 flex flex-col shadow-xl z-20 shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${meta.color}14`,
              borderColor: `${meta.color}30`,
              color: meta.color,
            }}
          >
            <Link2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span
              className="inline-block text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1"
              style={{ backgroundColor: `${meta.color}16`, color: meta.color }}
            >
              Relação · {meta.labelPt}
            </span>
            <h3 className="text-base font-extrabold text-slate-900 leading-snug">
              {relation.label}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Fechar relação"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Visual Bridge: Source -> Target */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Ligação entre Conceitos
          </div>

          <button
            type="button"
            onClick={() => onSelectConcept(source.id)}
            className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition-colors cursor-pointer group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${sourceDomain.color}16`, color: sourceDomain.color }}
            >
              <ConceptIcon name={source.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Origem</div>
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-indigo-700 truncate">
                {source.name}
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0" />
          </button>

          <div className="flex items-center justify-center gap-2 py-0.5">
            <span
              className="text-[11px] font-bold px-3 py-1 rounded-full text-white shadow-xs"
              style={{ backgroundColor: meta.color }}
            >
              ↓ {relation.label} ↓
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectConcept(target.id)}
            className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition-colors cursor-pointer group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${targetDomain.color}16`, color: targetDomain.color }}
            >
              <ConceptIcon name={target.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Destino</div>
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-indigo-700 truncate">
                {target.name}
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0" />
          </button>
        </div>

        {/* Explanation of the Relation */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            O que acontece nesta ligação?
          </h4>
          <div className="text-[13px] text-slate-700 leading-relaxed">
            <RichText text={relation.explanation} />
          </div>
        </div>

        {/* Technical Mechanism if available */}
        {relation.mechanism && (
          <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 p-3.5">
            <h4 className="text-xs font-bold text-indigo-900 mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-600" />
              Mecanismo / Protocolo Real
            </h4>
            <div className="text-xs text-indigo-950/90 leading-relaxed">
              <RichText text={relation.mechanism} />
            </div>
          </div>
        )}

        {/* Linked Underlying Concept if this edge represents a concept itself! */}
        {relatedConcept && (
          <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-3.5 space-y-2.5">
            <div className="text-xs font-bold text-amber-900">
              Esta ligação é também um conceito próprio!
            </div>
            <p className="text-xs text-amber-950/85 leading-relaxed">
              <strong>{relatedConcept.name}:</strong> {relatedConcept.oneLiner}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectConcept(relatedConcept.id)}
                className="flex-1 px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Abrir Conceito
              </button>
              <button
                type="button"
                onClick={() => onExploreMindMap(relatedConcept.id)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Mind-Map
              </button>
            </div>
          </div>
        )}

        {/* Quick context summary of both endpoints */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Resumo Rápido dos Extremos
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-200/70">
            <strong className="text-slate-900">{source.shortName}:</strong> {source.oneLiner}
          </div>
          <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-200/70">
            <strong className="text-slate-900">{target.shortName}:</strong> {target.oneLiner}
          </div>
        </div>
      </div>
    </aside>
  );
};
