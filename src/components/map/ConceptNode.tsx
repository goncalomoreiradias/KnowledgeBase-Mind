import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Plus, Link2 } from 'lucide-react';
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
  onExpandNeighbors?: (conceptId: string) => void;
}

const PARADIGM_BADGE: Record<string, string> = {
  Cloud: 'bg-violet-50 text-violet-700 border-violet-200',
  'On-Prem': 'bg-slate-100 text-slate-700 border-slate-300',
  Híbrido: 'bg-amber-50 text-amber-700 border-amber-200',
  Agnóstico: 'bg-emerald-50 text-emerald-700 border-emerald-200',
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
    onExpandNeighbors,
  } = nodeData;

  const isHorizontal = layoutDirection === 'LR';

  return (
    <div
      className={`group relative w-[238px] rounded-xl bg-white border transition-all duration-150 select-none ${
        isSelected
          ? 'border-indigo-500 ring-4 ring-indigo-500/15 shadow-lg scale-[1.02]'
          : isMatchedSearch
          ? 'border-amber-400 ring-3 ring-amber-400/20 shadow-md'
          : 'border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-md'
      } ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
    >
      {/* Colored domain accent top bar */}
      <div
        className="h-1.5 w-full rounded-t-xl"
        style={{ backgroundColor: domain.color }}
      />

      <Handle
        type="target"
        position={isHorizontal ? Position.Left : Position.Top}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-slate-400"
      />

      <div className="p-3">
        <div className="flex items-start gap-2.5">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: `${domain.color}14`,
              borderColor: `${domain.color}30`,
              color: domain.color,
            }}
          >
            <ConceptIcon name={concept.icon} className="w-4.5 h-4.5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <span
                className="text-[10px] font-semibold uppercase tracking-wider truncate"
                style={{ color: domain.color }}
              >
                {domain.shortName}
              </span>
              <span
                className={`text-[9.5px] font-medium px-1.5 py-0.5 rounded border leading-none shrink-0 ${
                  PARADIGM_BADGE[concept.paradigm] ?? 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {concept.paradigm}
              </span>
            </div>

            <h4 className="text-[13px] font-bold text-slate-900 leading-tight mt-0.5 truncate">
              {concept.shortName}
            </h4>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 leading-snug mt-2 line-clamp-2">
          {concept.oneLiner}
        </p>

        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100">
          <span className="inline-flex items-center gap-1 text-[10.5px] text-slate-400 font-medium">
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
              className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
              title="Expandir conceitos relacionados no mapa"
            >
              <Plus className="w-3 h-3" />
              +{hiddenNeighborCount} drill-down
            </button>
          ) : (
            <span className="text-[10px] font-medium text-slate-400">
              {concept.level}
            </span>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={isHorizontal ? Position.Right : Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-slate-400"
      />
    </div>
  );
});

ConceptNode.displayName = 'ConceptNode';
