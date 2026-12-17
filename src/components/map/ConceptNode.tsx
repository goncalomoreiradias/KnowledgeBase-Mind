import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Bookmark, Check, Link2, Plus, RotateCcw } from 'lucide-react';
import type { MasteryStatus } from '../../engine/learningRepository';
import type { Concept, Domain } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';

export interface ConceptNodeData extends Record<string, unknown> {
  concept: Concept;
  domain: Domain;
  isSelected: boolean;
  isMatchedSearch?: boolean;
  isDimmed?: boolean;
  connectionCount: number;
  hiddenNeighborCount?: number;
  layoutDirection: 'LR' | 'TB';
  masteryStatus?: MasteryStatus;
  isBookmarked?: boolean;
  onExpandNeighbors?: (conceptId: string) => void;
}

const PARADIGM_BADGE: Record<string, string> = {
  Cloud: 'bg-black/[0.035] text-[#4A4944] border-black/[0.08]',
  'On-Prem': 'bg-black/[0.045] text-[#3F3E3A] border-black/[0.1]',
  Híbrido: 'bg-[#C9A86A]/12 text-[#6B4E16] border-[#C9A86A]/30',
  Agnóstico: 'bg-[#FAFAF8] text-[#63625C] border-black/[0.08]',
};

export const ConceptNode: React.FC<NodeProps> = memo(({ data }) => {
  const nodeData = data as ConceptNodeData;
  const {
    concept,
    domain,
    isSelected,
    isMatchedSearch,
    isDimmed,
    connectionCount,
    hiddenNeighborCount = 0,
    layoutDirection,
    masteryStatus = 'unexplored',
    isBookmarked = false,
    onExpandNeighbors,
  } = nodeData;

  const isHorizontal = layoutDirection === 'LR';

  return (
    <div
      className={`group relative w-[238px] rounded-xl bg-white border transition-all duration-200 select-none ${
        isSelected
          ? 'border-[#111110] ring-4 ring-black/[0.08] shadow-[0_12px_28px_-10px_rgba(17,17,16,0.22)] scale-[1.02]'
          : isMatchedSearch
          ? 'border-[#C9A86A] ring-3 ring-[#C9A86A]/20 shadow-md'
          : 'border-black/[0.1] hover:border-black/[0.24] shadow-[0_2px_8px_rgba(17,17,16,0.03)] hover:shadow-[0_10px_24px_-10px_rgba(17,17,16,0.12)]'
      } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      {/* Whisper-thin domain accent hairline */}
      <div
        className="h-[3px] w-full rounded-t-xl"
        style={{ backgroundColor: domain.color }}
      />

      {/* Mastery / Bookmark subtle indicator in top-right corner */}
      {(masteryStatus !== 'unexplored' || isBookmarked) && (
        <div className="absolute -top-2 -right-2 flex items-center gap-1 z-10">
          {isBookmarked && (
            <span
              className="w-5 h-5 rounded-full bg-white border border-black/[0.12] shadow-xs flex items-center justify-center"
              title="Guardado no Caderno de Projeto"
            >
              <Bookmark className="w-2.5 h-2.5 fill-[#C9A86A] text-[#C9A86A]" />
            </span>
          )}
          {masteryStatus === 'mastered' && (
            <span
              className="w-5 h-5 rounded-full bg-[#111110] border border-white shadow-xs flex items-center justify-center"
              title="Conceito Dominado"
            >
              <Check className="w-3 h-3 text-[#C9A86A]" />
            </span>
          )}
          {masteryStatus === 'review' && (
            <span
              className="w-5 h-5 rounded-full bg-[#FBF6EB] border border-[#C9A86A]/60 shadow-xs flex items-center justify-center"
              title="Marcado para Rever"
            >
              <RotateCcw className="w-2.5 h-2.5 text-[#8A6218]" />
            </span>
          )}
        </div>
      )}

      <Handle
        type="target"
        position={isHorizontal ? Position.Left : Position.Top}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-[#8C8A82]"
      />

      <div className="p-3">
        <div className="flex items-start gap-2.5">
          <div
            className="w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${domain.color}10`,
              borderColor: `${domain.color}28`,
              color: domain.color,
            }}
          >
            <ConceptIcon name={concept.icon} className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <span
                className="text-[9.5px] font-mono font-medium uppercase tracking-[0.08em] truncate"
                style={{ color: domain.color }}
              >
                {domain.shortName}
              </span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.5 rounded border leading-none shrink-0 ${
                  PARADIGM_BADGE[concept.paradigm] ?? 'bg-[#FAFAF8] text-[#63625C] border-black/[0.08]'
                }`}
              >
                {concept.paradigm}
              </span>
            </div>

            <h4 className="text-[13px] font-semibold tracking-[-0.01em] text-[#111110] leading-tight mt-0.5 truncate">
              {concept.shortName}
            </h4>
          </div>
        </div>

        <p className="text-[11px] text-[#63625C] leading-snug mt-2 line-clamp-2">
          {concept.oneLiner}
        </p>

        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-black/[0.06]">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#8C8A82]">
            <Link2 className="w-3 h-3" />
            {connectionCount} {connectionCount === 1 ? 'ligação' : 'ligações'}
          </span>

          {hiddenNeighborCount > 0 && onExpandNeighbors ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpandNeighbors(concept.id);
              }}
              className="inline-flex items-center gap-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#111110] text-[#FAFAF8] hover:bg-[#262624] transition-colors cursor-pointer"
              title="Expandir conceitos relacionados no mapa"
            >
              <Plus className="w-2.5 h-2.5 text-[#C9A86A]" />
              +{hiddenNeighborCount} drill-down
            </button>
          ) : (
            <span className="text-[10px] font-mono text-[#9A9890]">
              {concept.level}
            </span>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={isHorizontal ? Position.Right : Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-[#8C8A82]"
      />
    </div>
  );
});

ConceptNode.displayName = 'ConceptNode';
