import React, { memo, useEffect, useMemo, useState } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  getSmoothStepPath,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type MiniMapNodeProps,
  type Node,
} from '@xyflow/react';
import { ArrowDown, ArrowRight, Eye, EyeOff, Focus, Layers } from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { computeDagrePositions, RELATION_TYPE_META } from '../../engine/graphEngine';
import type { Concept, ConceptRelation } from '../../types/schema';
import { ConceptNode, type ConceptNodeData } from './ConceptNode';
import { CustomRelationEdge, type RelationEdgeData } from './CustomRelationEdge';

const nodeTypes = { concept: ConceptNode };
const edgeTypes = { relation: CustomRelationEdge };

/**
 * Crisp vector mini-card for React Flow MiniMap: rounded white card with
 * colored domain accent header bar + soft placeholder lines (zero pixelation!).
 */
const SleekMiniMapNode: React.FC<MiniMapNodeProps> = memo(
  ({ id, x, y, width, height, color, selected, onClick }) => {
    const accent = color || '#6366F1';
    const r = Math.min(26, width * 0.14);
    const barH = Math.max(16, height * 0.18);

    return (
      <g
        onClick={onClick ? (e) => onClick(e, id) : undefined}
        style={{ cursor: 'pointer' }}
        shapeRendering="geometricPrecision"
      >
        {/* Soft card body */}
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={r}
          ry={r}
          fill="#FFFFFF"
          stroke={selected ? '#4F46E5' : '#CBD5E1'}
          strokeWidth={selected ? 14 : 7}
        />
        {/* Colored top accent pill */}
        <rect
          x={x + 12}
          y={y + 12}
          width={Math.max(10, width - 24)}
          height={barH}
          rx={barH / 2}
          ry={barH / 2}
          fill={accent}
          opacity={0.9}
        />
        {/* Clean minimal title/body skeleton bars */}
        <rect
          x={x + 16}
          y={y + 18 + barH + 10}
          width={Math.max(10, width * 0.56)}
          height={Math.max(10, height * 0.12)}
          rx={6}
          fill="#94A3B8"
          opacity={0.65}
        />
        <rect
          x={x + 16}
          y={y + 18 + barH + 34}
          width={Math.max(10, width * 0.74)}
          height={Math.max(8, height * 0.09)}
          rx={5}
          fill="#CBD5E1"
          opacity={0.75}
        />
      </g>
    );
  }
);
SleekMiniMapNode.displayName = 'SleekMiniMapNode';

const NODE_W = 244;
const NODE_H = 122;
const LABEL_W = 166;

interface RectBox {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
}

/**
 * Deterministic 2D collision-avoidance pass so edge label pills NEVER overlap each other
 * and NEVER overlap concept cards, even on dense multi-rank crossings.
 */
function resolveEdgeLabelCollisions(
  labels: RectBox[],
  nodeBoxes: { x: number; y: number; w: number; h: number }[],
  direction: 'LR' | 'TB'
): Map<string, { x: number; y: number }> {
  const items = labels.map((l) => ({ ...l }));
  const padLabel = 10;
  const padNode = 14;

  for (let iter = 0; iter < 28; iter++) {
    let moved = false;

    // 1. Repel overlapping edge label pairs
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const dx = b.cx - a.cx;
        const dy = b.cy - a.cy;
        const minW = (a.w + b.w) / 2 + padLabel;
        const minH = (a.h + b.h) / 2 + padLabel;

        if (Math.abs(dx) < minW && Math.abs(dy) < minH) {
          const overlapX = minW - Math.abs(dx);
          const overlapY = minH - Math.abs(dy);

          // In TB layout separate vertically first when stacked on same rank, or horizontally if close
          const preferY = direction === 'LR' ? overlapY <= overlapX * 1.4 : overlapY < overlapX * 0.7;

          if (preferY) {
            const push = overlapY / 2 + 1;
            const sign = dy === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dy);
            a.cy -= sign * push;
            b.cy += sign * push;
          } else {
            const push = overlapX / 2 + 1;
            const sign = dx === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dx);
            a.cx -= sign * push;
            b.cx += sign * push;
          }
          moved = true;
        }
      }
    }

    // 2. Push labels cleanly outside all concept node cards
    for (const item of items) {
      for (const nb of nodeBoxes) {
        const ncx = nb.x + nb.w / 2;
        const ncy = nb.y + nb.h / 2;
        const dx = item.cx - ncx;
        const dy = item.cy - ncy;
        const minW = (item.w + nb.w) / 2 + padNode;
        const minH = (item.h + nb.h) / 2 + padNode;

        if (Math.abs(dx) < minW && Math.abs(dy) < minH) {
          const overlapX = minW - Math.abs(dx);
          const overlapY = minH - Math.abs(dy);
          if (overlapY <= overlapX) {
            item.cy += (dy >= 0 ? 1 : -1) * (overlapY + 1);
          } else {
            item.cx += (dx >= 0 ? 1 : -1) * (overlapX + 1);
          }
          moved = true;
        }
      }
    }

    if (!moved) break;
  }

  return new Map(items.map((it) => [it.id, { x: it.cx, y: it.cy }]));
}

interface InnerMapProps {
  concepts: Concept[];
  relations: ConceptRelation[];
  selectedConceptId: string | null;
  selectedRelationId?: string | null;
  matchedConceptIds?: Set<string>;
  layoutDirection: 'LR' | 'TB';
  onToggleDirection?: () => void;
  onSelectConcept: (conceptId: string) => void;
  onSelectRelation?: (relationId: string) => void;
  onExpandNeighbors?: (conceptId: string) => void;
  mapKey: string;
  showExpandButtons?: boolean;
  headerOverlay?: React.ReactNode;
}

const InnerKnowledgeMapCanvas: React.FC<InnerMapProps> = ({
  concepts,
  relations,
  selectedConceptId,
  selectedRelationId = null,
  matchedConceptIds,
  layoutDirection,
  onToggleDirection,
  onSelectConcept,
  onSelectRelation,
  onExpandNeighbors,
  mapKey,
  showExpandButtons = false,
  headerOverlay,
}) => {
  const { fitView } = useReactFlow();
  const [showMiniMap, setShowMiniMap] = useState(true);

  const visibleIdSet = useMemo(() => new Set(concepts.map((c) => c.id)), [concepts]);

  const selectedRelationObj = useMemo(
    () => (selectedRelationId ? relations.find((r) => r.id === selectedRelationId) ?? null : null),
    [selectedRelationId, relations]
  );

  const highlightedNodeIds = useMemo(() => {
    if (selectedConceptId) {
      const set = new Set<string>([selectedConceptId]);
      for (const r of relations) {
        if (r.sourceId === selectedConceptId) set.add(r.targetId);
        if (r.targetId === selectedConceptId) set.add(r.sourceId);
      }
      return set;
    }
    if (selectedRelationObj) {
      return new Set<string>([selectedRelationObj.sourceId, selectedRelationObj.targetId]);
    }
    return null;
  }, [selectedConceptId, selectedRelationObj, relations]);

  const { nodes, edges } = useMemo(() => {
    const positions = computeDagrePositions(
      concepts.map((c) => ({ id: c.id, width: NODE_W, height: NODE_H })),
      relations.map((r) => ({ source: r.sourceId, target: r.targetId })),
      layoutDirection
    );

    const nodeBoxes = concepts.map((c) => {
      const pos = positions.get(c.id) ?? { x: 0, y: 0 };
      return { x: pos.x, y: pos.y, w: NODE_W, h: NODE_H };
    });

    const isHorizontal = layoutDirection === 'LR';
    const srcPos = isHorizontal ? Position.Right : Position.Bottom;
    const tgtPos = isHorizontal ? Position.Left : Position.Top;

    // Pre-compute each edge's raw path label midpoint & staggered offset
    const edgeOffsets = new Map<string, number>();
    const rawLabelBoxes: RectBox[] = relations.map((rel, idx) => {
      const sp = positions.get(rel.sourceId) ?? { x: 0, y: 0 };
      const tp = positions.get(rel.targetId) ?? { x: 0, y: 0 };
      const sourceX = isHorizontal ? sp.x + NODE_W : sp.x + NODE_W / 2;
      const sourceY = isHorizontal ? sp.y + NODE_H / 2 : sp.y + NODE_H;
      const targetX = isHorizontal ? tp.x : tp.x + NODE_W / 2;
      const targetY = isHorizontal ? tp.y + NODE_H / 2 : tp.y;

      const offset = 22 + (idx % 4) * 10;
      edgeOffsets.set(rel.id, offset);

      const [, rawX, rawY] = getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition: srcPos,
        targetX,
        targetY,
        targetPosition: tgtPos,
        borderRadius: 16,
        offset,
      });

      const estimatedW = Math.min(LABEL_W, Math.max(96, rel.label.length * 6.8 + 26));
      const estimatedH = rel.label.length > 22 ? 38 : 28;
      return { id: rel.id, cx: rawX, cy: rawY, w: estimatedW, h: estimatedH };
    });

    const resolvedLabels = resolveEdgeLabelCollisions(
      rawLabelBoxes,
      nodeBoxes,
      layoutDirection
    );

    const rfNodes: Node<ConceptNodeData>[] = concepts.map((concept) => {
      const domain = knowledgeGraph.getDomain(concept.domainId)!;
      const pos = positions.get(concept.id) ?? { x: 0, y: 0 };
      const isSelected = concept.id === selectedConceptId;
      const isDimmed =
        highlightedNodeIds !== null && !highlightedNodeIds.has(concept.id);

      return {
        id: concept.id,
        type: 'concept',
        position: pos,
        data: {
          concept,
          domain,
          isSelected,
          isMatchedSearch: matchedConceptIds?.has(concept.id) ?? false,
          isDimmed,
          connectionCount: knowledgeGraph.getConnectionCount(concept.id),
          hiddenNeighborCount: showExpandButtons
            ? knowledgeGraph.getHiddenNeighborCount(concept.id, visibleIdSet)
            : 0,
          layoutDirection,
          onExpandNeighbors,
        },
      };
    });

    const rfEdges: Edge<RelationEdgeData>[] = relations.map((rel) => {
      const meta = RELATION_TYPE_META[rel.type];
      const isEdgeSelected = rel.id === selectedRelationId;
      const touchesSelectedNode =
        selectedConceptId !== null &&
        (rel.sourceId === selectedConceptId || rel.targetId === selectedConceptId);
      const isHighlighted = isEdgeSelected || touchesSelectedNode;
      const isDimmed =
        (selectedConceptId !== null || selectedRelationId !== null) && !isHighlighted;
      const resolved = resolvedLabels.get(rel.id);

      return {
        id: rel.id,
        source: rel.sourceId,
        target: rel.targetId,
        type: 'relation',
        animated: Boolean(rel.animated || isHighlighted),
        data: {
          relation: rel,
          color: meta.color,
          dashed: meta.dashed,
          isSelected: isEdgeSelected,
          isHighlighted,
          isDimmed,
          adjustedLabelX: resolved?.x,
          adjustedLabelY: resolved?.y,
          pathOffset: edgeOffsets.get(rel.id) ?? 26,
          onSelectRelation,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 16,
          height: 16,
          color: isHighlighted ? '#4F46E5' : meta.color,
        },
      };
    });

    return { nodes: rfNodes, edges: rfEdges };
  }, [
    concepts,
    relations,
    selectedConceptId,
    selectedRelationId,
    highlightedNodeIds,
    matchedConceptIds,
    layoutDirection,
    visibleIdSet,
    showExpandButtons,
    onExpandNeighbors,
    onSelectRelation,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fitView({ padding: 0.14, duration: 360 });
    }, 45);
    return () => clearTimeout(timer);
  }, [mapKey, layoutDirection, concepts.length, fitView]);

  return (
    <div className="relative w-full h-full bg-[#F8FAFC]">
      {headerOverlay && (
        <div className="absolute top-3 left-3 right-3 z-20 pointer-events-none flex items-start justify-between gap-3">
          <div className="pointer-events-auto">{headerOverlay}</div>

          <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-1 shadow-sm">
            {onToggleDirection && (
              <button
                type="button"
                onClick={onToggleDirection}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Alternar direção do mapa (Horizontal / Vertical)"
              >
                {layoutDirection === 'LR' ? (
                  <>
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
                    Fluxo (Esq → Dir)
                  </>
                ) : (
                  <>
                    <ArrowDown className="w-3.5 h-3.5 text-indigo-600" />
                    Hierarquia (Topo → Base)
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowMiniMap((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title={showMiniMap ? 'Ocultar minimapa' : 'Mostrar minimapa'}
            >
              {showMiniMap ? (
                <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-indigo-600" />
              )}
              <span className="hidden sm:inline">Minimapa</span>
            </button>
            <button
              type="button"
              onClick={() => fitView({ padding: 0.14, duration: 320 })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Centrar mapa completo"
            >
              <Focus className="w-3.5 h-3.5 text-slate-500" />
              Ajustar
            </button>
          </div>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={(_, node) => onSelectConcept(node.id)}
        onEdgeClick={(_, edge) => onSelectRelation?.(edge.id)}
        fitView
        minZoom={0.18}
        maxZoom={1.7}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#CBD5E1" />
        <Controls position="bottom-left" showInteractive={false} />
        {showMiniMap && (
          <MiniMap
            position="bottom-right"
            pannable
            zoomable
            nodeComponent={SleekMiniMapNode}
            bgColor="#F8FAFC"
            maskColor="rgba(226, 232, 240, 0.52)"
            maskStrokeColor="#6366F1"
            maskStrokeWidth={1.5}
            nodeColor={(n) => {
              const d = n.data as ConceptNodeData | undefined;
              return d?.domain?.color ?? '#64748B';
            }}
            style={{ width: 196, height: 128 }}
          />
        )}
      </ReactFlow>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur border border-slate-200/80 shadow-xs text-[11px] text-slate-500">
        <Layers className="w-3.5 h-3.5 text-indigo-500" />
        <span>
          <strong className="text-slate-700">{concepts.length}</strong> conceitos ·{' '}
          <strong className="text-slate-700">{relations.length}</strong> relações clicáveis · Clica num bloco ou numa relação para explorar
        </span>
      </div>
    </div>
  );
};

export const KnowledgeMapCanvas: React.FC<InnerMapProps> = (props) => (
  <ReactFlowProvider>
    <InnerKnowledgeMapCanvas {...props} />
  </ReactFlowProvider>
);
