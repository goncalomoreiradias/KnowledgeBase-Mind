import React from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Link2,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { RELATION_TYPE_META } from '../../engine/graphEngine';
import type { ConceptRelation } from '../../types/schema';
import { RichText } from '../common/RichText';
import { ConceptIcon } from '../icons/ConceptIcon';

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
    <aside className="atlas-fade fixed inset-0 z-40 md:static md:inset-auto md:z-20 w-full md:w-[410px] lg:w-[440px] h-full bg-white md:border-l border-black/[0.08] flex flex-col shadow-[0_0_40px_rgba(17,17,16,0.14)] md:shadow-[0_0_40px_rgba(17,17,16,0.08)] shrink-0">
      {/* Header */}
      <div className="p-5 border-b border-black/[0.07] bg-[#FAFAF8]/70 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${meta.color}12`,
              borderColor: `${meta.color}28`,
              color: meta.color,
            }}
          >
            <Link2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span
              className="inline-block text-[10px] font-mono font-medium uppercase tracking-[0.14em] mb-1"
              style={{ color: meta.color }}
            >
              Relação · {meta.labelPt}
            </span>
            <h3 className="font-editorial text-[21px] font-normal text-[#111110] leading-tight">
              {relation.label}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] transition-colors cursor-pointer"
          aria-label="Fechar relação"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Visual Bridge: Source -> Target */}
        <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 space-y-2.5">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Ligação entre Conceitos
          </div>

          <button
            type="button"
            onClick={() => onSelectConcept(source.id)}
            className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-black/[0.08] hover:border-[#111110]/35 transition-all cursor-pointer group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${sourceDomain.color}14`, color: sourceDomain.color }}
            >
              <ConceptIcon name={source.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#8C8A82]">
                Origem
              </div>
              <div className="text-xs font-semibold text-[#111110] truncate">{source.name}</div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-black/25 group-hover:text-[#111110] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>

          <div className="flex items-center justify-center py-0.5">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#111110] text-[#FAFAF8]">
              ↓ {relation.label} ↓
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectConcept(target.id)}
            className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-black/[0.08] hover:border-[#111110]/35 transition-all cursor-pointer group"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${targetDomain.color}14`, color: targetDomain.color }}
            >
              <ConceptIcon name={target.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#8C8A82]">
                Destino
              </div>
              <div className="text-xs font-semibold text-[#111110] truncate">{target.name}</div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-black/25 group-hover:text-[#111110] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        </div>

        {/* Explanation of the Relation */}
        <div>
          <h4 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-1.5">
            O que acontece nesta ligação
          </h4>
          <div className="text-[13px] text-[#2A2926] leading-[1.65]">
            <RichText text={relation.explanation} />
          </div>
        </div>

        {/* Technical Mechanism if available */}
        {relation.mechanism && (
          <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A]">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C9A86A] mb-1.5 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              Mecanismo · Protocolo Real
            </h4>
            <div className="text-xs text-[#E8E6DF] leading-relaxed">
              <RichText text={relation.mechanism} />
            </div>
          </div>
        )}

        {/* Linked Underlying Concept if this edge represents a concept itself */}
        {relatedConcept && (
          <div className="rounded-xl bg-[#FBF8F1] border border-[#C9A86A]/35 p-4 space-y-2.5">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#7D5B1C]">
              Conceito Próprio Associado
            </div>
            <p className="text-xs text-[#4A3712] leading-relaxed">
              <strong>{relatedConcept.name}:</strong> {relatedConcept.oneLiner}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectConcept(relatedConcept.id)}
                className="flex-1 px-3 py-2 rounded-lg bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
              >
                Abrir Conceito
              </button>
              <button
                type="button"
                onClick={() => onExploreMindMap(relatedConcept.id)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white hover:bg-black/[0.03] text-[#111110] border border-black/[0.12] text-xs font-medium transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Mind-Map
              </button>
            </div>
          </div>
        )}

        {/* Quick context summary of both endpoints */}
        <div className="pt-3 border-t border-black/[0.07] space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Resumo dos Extremos
          </div>
          <div className="text-xs text-[#4A4944] bg-[#FAFAF8] rounded-xl p-3 border border-black/[0.07]">
            <strong className="text-[#111110]">{source.shortName}:</strong> {source.oneLiner}
          </div>
          <div className="text-xs text-[#4A4944] bg-[#FAFAF8] rounded-xl p-3 border border-black/[0.07]">
            <strong className="text-[#111110]">{target.shortName}:</strong> {target.oneLiner}
          </div>
        </div>
      </div>
    </aside>
  );
};
