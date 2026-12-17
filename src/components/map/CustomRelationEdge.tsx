import React from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type EdgeProps,
} from '@xyflow/react';
import type { ConceptRelation } from '../../types/schema';

export interface RelationEdgeData extends Record<string, unknown> {
  relation: ConceptRelation;
  color: string;
  dashed?: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  /** Collision-free label center coordinates computed by KnowledgeMapCanvas */
  adjustedLabelX?: number;
  adjustedLabelY?: number;
  pathOffset?: number;
  onSelectRelation?: (relationId: string) => void;
}

export const CustomRelationEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  data,
}) => {
  const edgeData = data as RelationEdgeData | undefined;
  const relation = edgeData?.relation;
  const color = edgeData?.color ?? '#64748B';
  const isSelected = Boolean(edgeData?.isSelected);
  const isHighlighted = Boolean(edgeData?.isHighlighted);
  const isDimmed = Boolean(edgeData?.isDimmed);

  const [edgePath, rawLabelX, rawLabelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
    offset: edgeData?.pathOffset ?? 26,
  });

  const finalX = edgeData?.adjustedLabelX ?? rawLabelX;
  const finalY = edgeData?.adjustedLabelY ?? rawLabelY;
  const distMoved = Math.hypot(finalX - rawLabelX, finalY - rawLabelY);

  const activeColor = isSelected ? '#111110' : isHighlighted ? '#111110' : color;

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        interactionWidth={26}
        style={{
          stroke: activeColor,
          strokeWidth: isSelected ? 3 : isHighlighted ? 2.4 : 1.7,
          strokeDasharray: edgeData?.dashed ? '6 4' : undefined,
          opacity: isDimmed ? 0.16 : 0.88,
          cursor: 'pointer',
        }}
      />

      {/* Subtle dotted leader tether when anti-overlap nudges a pill away from crowded crossings */}
      {relation && distMoved > 22 && !isDimmed && (
        <line
          x1={rawLabelX}
          y1={rawLabelY}
          x2={finalX}
          y2={finalY}
          stroke={activeColor}
          strokeWidth={1.1}
          strokeDasharray="2 3"
          opacity={0.45}
          pointerEvents="none"
        />
      )}

      {relation && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${finalX}px,${finalY}px)`,
              pointerEvents: 'all',
              zIndex: isSelected ? 100 : isHighlighted ? 65 : 30,
            }}
            className="nodrag nopan"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                edgeData?.onSelectRelation?.(relation.id);
              }}
              title="Clica para explorar esta relação / mecanismo"
              className={`max-w-[162px] text-center leading-tight px-2.5 py-1 rounded-lg border text-[10.5px] font-medium transition-all duration-200 cursor-pointer shadow-[0_1px_4px_rgba(17,17,16,0.06)] ${
                isSelected
                  ? 'bg-[#111110] text-[#FAFAF8] border-[#111110] ring-4 ring-black/[0.1] scale-105 shadow-md'
                  : isHighlighted
                  ? 'bg-[#FAFAF8] text-[#111110] border-[#111110]/45 hover:bg-white'
                  : 'bg-white/98 text-[#3F3E3A] border-black/[0.12] hover:border-[#111110]/40 hover:bg-white hover:text-[#111110] hover:scale-105'
              } ${isDimmed ? 'opacity-20 hover:opacity-100' : 'opacity-100'}`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: isSelected ? '#C9A86A' : activeColor }}
                />
                <span className="line-clamp-2">{relation.label}</span>
              </span>
            </button>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};
