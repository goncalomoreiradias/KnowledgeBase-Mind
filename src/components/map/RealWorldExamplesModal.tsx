import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import { ALL_REAL_WORLD_EXAMPLES, getExamplesForSubmap } from '../../data/realWorldExamples';
import type {
  ExampleFlowEdge,
  ExampleFlowNode,
  ExampleNodeRole,
  RealWorldMapExample,
} from '../../types/realWorldExamples';
import { RichText } from '../common/RichText';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';

interface RealWorldExamplesModalProps {
  isOpen: boolean;
  submapId: string;
  submapTitle: string;
  onClose: () => void;
  onSelectConcept: (conceptId: string) => void;
}

const ROLE_STYLES: Record<
  ExampleNodeRole,
  { border: string; bg: string; badge: string; label: string; dot: string }
> = {
  source: {
    border: 'border-slate-300',
    bg: 'bg-white',
    badge: 'bg-slate-100 text-slate-700',
    label: 'Origem',
    dot: '#475569',
  },
  broker: {
    border: 'border-amber-300',
    bg: 'bg-[#FFFDF7]',
    badge: 'bg-amber-100 text-amber-900',
    label: 'Backbone',
    dot: '#B45309',
  },
  compute: {
    border: 'border-blue-300',
    bg: 'bg-[#F8FAFF]',
    badge: 'bg-blue-100 text-blue-900',
    label: 'Processamento',
    dot: '#1D4ED8',
  },
  storage: {
    border: 'border-emerald-300',
    bg: 'bg-[#F6FDF9]',
    badge: 'bg-emerald-100 text-emerald-900',
    label: 'Dados / ODL',
    dot: '#047857',
  },
  security: {
    border: 'border-rose-300',
    bg: 'bg-[#FFF8F8]',
    badge: 'bg-rose-100 text-rose-900',
    label: 'Segurança',
    dot: '#BE123C',
  },
  consumer: {
    border: 'border-violet-300',
    bg: 'bg-[#FAF8FF]',
    badge: 'bg-violet-100 text-violet-900',
    label: 'Destino / App',
    dot: '#6D28D9',
  },
};

// Layout geometry for crisp zero-overlap 4-column interactive architectural diagram
const COL_W = 216;
const COL_GAP = 54;
const PAD_X = 18;
const PAD_Y = 44;
const NODE_H = 104;
const ROW_GAP = 22;
const CANVAS_W = PAD_X * 2 + COL_W * 4 + COL_GAP * 3; // 1062px

export const RealWorldExamplesModal: React.FC<RealWorldExamplesModalProps> = ({
  isOpen,
  submapId,
  submapTitle,
  onClose,
  onSelectConcept,
}) => {
  const [showAllLibrary, setShowAllLibrary] = useState(false);

  const submapExamples = useMemo(() => getExamplesForSubmap(submapId), [submapId]);
  const visibleExamples: RealWorldMapExample[] = showAllLibrary
    ? ALL_REAL_WORLD_EXAMPLES
    : submapExamples;

  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    () => submapExamples[0]?.id ?? ALL_REAL_WORLD_EXAMPLES[0].id
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);

  // Sync selected example cleanly when submapId changes (render-time sync, zero effect setState)
  const [prevSubmapId, setPrevSubmapId] = useState(submapId);
  if (prevSubmapId !== submapId) {
    setPrevSubmapId(submapId);
    setShowAllLibrary(false);
    const first = getExamplesForSubmap(submapId)[0];
    setSelectedExampleId(first?.id ?? ALL_REAL_WORLD_EXAMPLES[0].id);
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeExample = useMemo(
    () =>
      visibleExamples.find((e) => e.id === selectedExampleId) ??
      visibleExamples[0] ??
      ALL_REAL_WORLD_EXAMPLES[0],
    [visibleExamples, selectedExampleId]
  );

  // Compute deterministic coordinates per node grouped by column (0..3)
  const layout = useMemo(() => {
    const byCol: ExampleFlowNode[][] = [[], [], [], []];
    for (const node of activeExample.nodes) {
      byCol[node.column].push(node);
    }
    const maxRows = Math.max(1, ...byCol.map((c) => c.length));
    const totalContentH = maxRows * NODE_H + (maxRows - 1) * ROW_GAP;
    const canvasH = PAD_Y + totalContentH + 24;

    const coords = new Map<string, { x: number; y: number; cx: number; cy: number }>();
    byCol.forEach((colNodes, colIdx) => {
      const colH = colNodes.length * NODE_H + Math.max(0, colNodes.length - 1) * ROW_GAP;
      const startY = PAD_Y + (totalContentH - colH) / 2;
      const x = PAD_X + colIdx * (COL_W + COL_GAP);
      colNodes.forEach((n, rowIdx) => {
        const y = startY + rowIdx * (NODE_H + ROW_GAP);
        coords.set(n.id, { x, y, cx: x + COL_W / 2, cy: y + NODE_H / 2 });
      });
    });

    return { coords, canvasH };
  }, [activeExample]);

  if (!isOpen) return null;

  const activeNode: ExampleFlowNode =
    (selectedNodeId && activeExample.nodes.find((n) => n.id === selectedNodeId)) ||
    activeExample.nodes.find((n) => n.role === 'broker') ||
    activeExample.nodes[0];

  const activeEdge: ExampleFlowEdge | null = selectedEdgeId
    ? activeExample.edges.find((e) => e.id === selectedEdgeId) ?? null
    : null;

  const linkedConcept = activeNode.linkedConceptId
    ? knowledgeGraph.getConcept(activeNode.linkedConceptId)
    : undefined;

  return (
    <div
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/60 backdrop-blur-[3px] flex items-center justify-center p-2.5 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[93vh] bg-white rounded-2xl shadow-[0_32px_90px_-20px_rgba(17,17,16,0.5)] border border-black/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Brass Hairline */}
        <div className="h-[3.5px] w-full bg-gradient-to-r from-[#121211] via-[#C9A86A] to-[#0F6B4E] shrink-0" />

        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-black/[0.08] bg-[#FAFAF8] space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#8C8A82]">
                <span className="inline-flex items-center gap-1 text-[#7D5B1C] font-semibold">
                  <Sparkles className="w-3 h-3 text-[#C9A86A]" />
                  Exemplos Reais de Mundo Real
                </span>
                <span>·</span>
                <span className="truncate">Mapa: {submapTitle}</span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-normal text-[#111110] leading-tight mt-0.5">
                {activeExample.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowAllLibrary((v) => !v)}
                className={`px-3 py-1.5 rounded-xl border text-[11px] font-medium transition-colors cursor-pointer ${
                  showAllLibrary
                    ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                    : 'bg-white text-[#4A4944] border-black/[0.1] hover:border-black/[0.25]'
                }`}
              >
                {showAllLibrary
                  ? `Todos os Casos (${ALL_REAL_WORLD_EXAMPLES.length})`
                  : `Explorar todos (${ALL_REAL_WORLD_EXAMPLES.length})`}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] cursor-pointer"
                aria-label="Fechar exemplos reais"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Selectable Example Switcher Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {visibleExamples.map((ex) => {
              const isSelected = ex.id === activeExample.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setSelectedExampleId(ex.id);
                    setSelectedNodeId(null);
                    setSelectedEdgeId(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition-all cursor-pointer inline-flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                      : 'bg-white text-[#4A4944] border-black/[0.09] hover:border-black/[0.25]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      ex.visibility === 'public' ? 'bg-emerald-400' : 'bg-[#C9A86A]'
                    }`}
                  />
                  <span>{ex.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          key={activeExample.id}
          className="atlas-lens-enter flex-1 overflow-y-auto p-5 sm:p-6 space-y-5"
        >
          {/* Context Metadata Strip (Sector, Public vs Reference, Vendors, Architectural Highlight) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
            <div className="lg:col-span-2 rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-black/[0.1] text-[#111110] font-medium">
                  <Building2 className="w-3 h-3 text-[#C9A86A]" />
                  Setor: {activeExample.sector}
                </span>
                {activeExample.visibility === 'public' ? (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 font-medium">
                    <Globe className="w-3 h-3 text-emerald-700" />
                    Caso Público · Referenciado
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-mono px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-medium">
                    <ShieldCheck className="w-3 h-3 text-amber-700" />
                    Padrão de Referência (Indústria)
                  </span>
                )}
                <span className="text-[11px] text-[#63625C]">{activeExample.organization}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed pt-1">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82] block mb-0.5">
                    Problema Real
                  </span>
                  <p className="text-[#2A2926]">{activeExample.problemStatement}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 block mb-0.5">
                    Resultado de Negócio
                  </span>
                  <p className="text-[#1F3A32]">{activeExample.businessOutcome}</p>
                </div>
              </div>
            </div>

            {/* Fan-Out / Architectural Key Distinction Plate */}
            <div className="rounded-2xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A] flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#C9A86A] mb-1.5">
                  Porque Funciona Assim (Fluxo &amp; Ramos)
                </div>
                <div className="text-xs text-[#EDEBE4] leading-relaxed">
                  <RichText text={activeExample.architecturalHighlight} inverted />
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-white/10 text-[10.5px] font-mono text-[#A8A69E]">
                Clica em qualquer bloco ou seta abaixo para inspecionar os dados exatos.
              </div>
            </div>
          </div>

          {/* ════════════ INTERACTIVE 4-COLUMN VISUAL ARCHITECTURE DIAGRAM ════════════ */}
          <div className="rounded-2xl border border-black/[0.09] bg-[#FAFAF8] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-black/[0.07] bg-white flex flex-wrap items-center justify-between gap-2">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] flex items-center gap-1.5 font-semibold">
                <Layers className="w-3.5 h-3.5 text-[#C9A86A]" />
                Arquitetura Real Ponta-a-Ponta · Fluxos &amp; Dados no Fio
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#63625C]">
                {(['source', 'broker', 'compute', 'storage', 'security', 'consumer'] as ExampleNodeRole[]).map(
                  (role) => (
                    <span key={role} className="inline-flex items-center gap-1">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: ROLE_STYLES[role].dot }}
                      />
                      {ROLE_STYLES[role].label}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="overflow-x-auto p-3 sm:p-4 atlas-paper-grid">
              <div
                className="relative mx-auto select-none"
                style={{ width: CANVAS_W, height: layout.canvasH }}
              >
                {/* Column Header Labels */}
                {activeExample.columnLabels.map((label, colIdx) => (
                  <div
                    key={label}
                    className="absolute top-1 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8A82] font-semibold truncate px-1"
                    style={{
                      left: PAD_X + colIdx * (COL_W + COL_GAP),
                      width: COL_W,
                    }}
                  >
                    {label}
                  </div>
                ))}

                {/* SVG Layer for Curved Directional Edges */}
                <svg
                  width={CANVAS_W}
                  height={layout.canvasH}
                  className="absolute inset-0 pointer-events-none"
                >
                  <defs>
                    <marker
                      id="ex-arrow-default"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#9A9890" />
                    </marker>
                    <marker
                      id="ex-arrow-active"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#B45309" />
                    </marker>
                  </defs>

                  {activeExample.edges.map((edge) => {
                    const src = layout.coords.get(edge.from);
                    const tgt = layout.coords.get(edge.to);
                    if (!src || !tgt) return null;

                    const isForward = tgt.x >= src.x;
                    const x1 = isForward ? src.x + COL_W : src.x;
                    const y1 = src.cy;
                    const x2 = isForward ? tgt.x : tgt.x + COL_W;
                    const y2 = tgt.cy;

                    let d: string;
                    if (isForward && tgt.x === src.x) {
                      // Same-column vertical connector
                      const goingDown = tgt.y > src.y;
                      const sy = goingDown ? src.y + NODE_H : src.y;
                      const ty = goingDown ? tgt.y : tgt.y + NODE_H;
                      d = `M ${src.cx} ${sy} L ${tgt.cx} ${ty}`;
                    } else if (!isForward) {
                      // Feedback loop curving cleanly along the bottom
                      const loopY = Math.max(src.y, tgt.y) + NODE_H + 14;
                      d = `M ${src.cx} ${src.y + NODE_H} C ${src.cx} ${loopY + 14}, ${tgt.cx} ${loopY + 14}, ${tgt.cx} ${tgt.y + NODE_H}`;
                    } else {
                      const midX = (x1 + x2) / 2;
                      d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
                    }

                    const isConnectedToSelection =
                      selectedEdgeId === edge.id ||
                      (selectedNodeId !== null &&
                        (edge.from === selectedNodeId || edge.to === selectedNodeId));
                    const isEmphasized = isConnectedToSelection || (!selectedNodeId && !selectedEdgeId && edge.highlighted);

                    return (
                      <g key={edge.id}>
                        <path
                          d={d}
                          fill="none"
                          stroke={isEmphasized ? '#B45309' : '#B8B5AC'}
                          strokeWidth={isConnectedToSelection ? 2.6 : isEmphasized ? 2 : 1.5}
                          strokeDasharray={!isForward ? '5 4' : undefined}
                          markerEnd={isEmphasized ? 'url(#ex-arrow-active)' : 'url(#ex-arrow-default)'}
                          opacity={
                            (selectedNodeId || selectedEdgeId) && !isConnectedToSelection ? 0.28 : 1
                          }
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Interactive HTML Node Cards with Real Vendor Logos */}
                {activeExample.nodes.map((node) => {
                  const pos = layout.coords.get(node.id);
                  if (!pos) return null;
                  const style = ROLE_STYLES[node.role];
                  const isSelected = activeNode.id === node.id && !activeEdge;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        setSelectedEdgeId(null);
                      }}
                      style={{
                        left: pos.x,
                        top: pos.y,
                        width: COL_W,
                        height: NODE_H,
                      }}
                      className={`absolute text-left rounded-xl border p-2.5 transition-all cursor-pointer flex flex-col justify-between shadow-2xs ${
                        isSelected
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] ring-2 ring-[#C9A86A]/70 shadow-md scale-[1.015] z-10'
                          : `${style.bg} ${style.border} text-[#111110] hover:border-[#111110]/45 hover:shadow-sm`
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        {node.vendorId ? (
                          <div className="shrink-0 bg-white rounded-lg p-0.5 border border-black/[0.08]">
                            <VendorLogo vendorId={node.vendorId} size={24} />
                          </div>
                        ) : (
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? 'bg-white/10 border-white/20 text-[#C9A86A]'
                                : 'bg-white border-black/[0.08] text-[#111110]'
                            }`}
                          >
                            <ConceptIcon name={node.icon} className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-[11.5px] font-semibold leading-tight line-clamp-2 ${
                              isSelected ? 'text-white' : 'text-[#111110]'
                            }`}
                          >
                            {node.title}
                          </div>
                          <div
                            className={`text-[10px] truncate mt-0.5 ${
                              isSelected ? 'text-[#C9A86A]' : 'text-[#63625C]'
                            }`}
                          >
                            {node.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-black/[0.06]">
                        <span
                          className={`text-[9.5px] font-mono truncate ${
                            isSelected ? 'text-[#D4D1C7]' : 'text-[#63625C]'
                          }`}
                        >
                          {node.techStack}
                        </span>
                        <span
                          className={`text-[8.5px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                            isSelected ? 'bg-white/12 text-[#FAFAF8]' : style.badge
                          }`}
                        >
                          {style.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ════════════ LIVE DATA PAYLOAD INSPECTOR + EDGE BRANCHES TABLE ════════════ */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left: Selected Component / Edge Deep Inspector */}
            <div className="rounded-2xl border border-black/[0.09] bg-white p-4 sm:p-5 space-y-3">
              {activeEdge ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold">
                      Fluxo de Dados Selecionado
                    </span>
                    {activeEdge.branchBadge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FBF8F1] border border-[#C9A86A]/45 text-[#7D5B1C]">
                        {activeEdge.branchBadge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-semibold text-[#111110]">{activeEdge.label}</h4>
                  <div className="text-xs text-[#3F3E3A] space-y-2">
                    <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82] block mb-0.5">
                        Que dados passam nesta ligação?
                      </span>
                      <span className="font-medium text-[#111110]">{activeEdge.dataCarried}</span>
                    </div>
                    <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82] block mb-0.5">
                        Protocolo &amp; SLA
                      </span>
                      <span className="font-mono text-[#111110]">{activeEdge.protocol}</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {activeNode.vendorId ? (
                        <VendorLogo vendorId={activeNode.vendorId} size={30} />
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-[#FAFAF8] border border-black/[0.08] flex items-center justify-center">
                          <ConceptIcon name={activeNode.icon} className="w-4 h-4 text-[#111110]" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                          Componente Inspecionado · {activeNode.techStack}
                        </div>
                        <h4 className="text-[15px] font-semibold text-[#111110] truncate">
                          {activeNode.title}
                        </h4>
                      </div>
                    </div>
                    {linkedConcept && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectConcept(linkedConcept.id);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-[11px] font-medium shrink-0 cursor-pointer transition-colors"
                      >
                        <Compass className="w-3 h-3 text-[#C9A86A]" />
                        Ver conceito
                      </button>
                    )}
                  </div>

                  <div className="text-xs text-[#3F3E3A] leading-relaxed">
                    <RichText text={activeNode.whatItDoes} />
                  </div>

                  {activeNode.samplePayload && (
                    <div className="rounded-xl bg-[#121211] text-[#EDEBE4] p-3.5 border border-black/15">
                      <div className="text-[9.5px] font-mono uppercase tracking-[0.15em] text-[#C9A86A] mb-1.5">
                        Exemplo Real de Dados / Eventos Neste Nó
                      </div>
                      <pre className="font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap text-[#F4F3EE] m-0">
                        {activeNode.samplePayload}
                      </pre>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right: Clickable List of All Data Flows & Fan-Out Branches */}
            <div className="rounded-2xl border border-black/[0.09] bg-[#FAFAF8] p-4 sm:p-5 space-y-2.5">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] font-semibold flex items-center justify-between">
                <span>Fluxos &amp; Ramos de Dados ({activeExample.edges.length})</span>
                <span className="font-normal text-[#8C8A82]">Clica para destacar seta</span>
              </div>

              <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
                {activeExample.edges.map((edge) => {
                  const srcName =
                    activeExample.nodes.find((n) => n.id === edge.from)?.title ?? edge.from;
                  const tgtName =
                    activeExample.nodes.find((n) => n.id === edge.to)?.title ?? edge.to;
                  const isEdgeSelected = selectedEdgeId === edge.id;

                  return (
                    <button
                      key={edge.id}
                      type="button"
                      onClick={() => {
                        setSelectedEdgeId(edge.id);
                        setSelectedNodeId(null);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isEdgeSelected
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                          : 'bg-white border-black/[0.07] hover:border-[#111110]/30 text-[#111110]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[11px] font-semibold flex items-center gap-1 min-w-0 truncate">
                          <span className="truncate">{srcName}</span>
                          <ArrowRight className="w-3 h-3 shrink-0 text-[#C9A86A]" />
                          <span className="truncate">{tgtName}</span>
                        </div>
                        {edge.branchBadge && (
                          <span
                            className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                              isEdgeSelected
                                ? 'bg-white/15 text-[#C9A86A]'
                                : 'bg-[#FBF8F1] text-[#7D5B1C] border border-[#C9A86A]/35'
                            }`}
                          >
                            {edge.branchBadge}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[11px] mt-1 leading-snug ${
                          isEdgeSelected ? 'text-[#D4D1C7]' : 'text-[#4A4944]'
                        }`}
                      >
                        <strong>Dados:</strong> {edge.dataCarried}
                      </div>
                      <div
                        className={`text-[10px] font-mono mt-0.5 ${
                          isEdgeSelected ? 'text-[#A8A69E]' : 'text-[#8C8A82]'
                        }`}
                      >
                        {edge.protocol}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Public References & Sources */}
          {activeExample.publicReferences && activeExample.publicReferences.length > 0 && (
            <div className="rounded-2xl border border-black/[0.08] bg-white p-4 space-y-2">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#63625C] flex items-center gap-1.5 font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#0F6B4E]" />
                Referências &amp; Fontes da Indústria
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {activeExample.publicReferences.map((ref, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#FAFAF8] border border-black/[0.06] p-3 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#111110] flex items-center gap-1">
                        <span>{ref.label}</span>
                        <ExternalLink className="w-3 h-3 text-[#8C8A82] shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#63625C] mt-0.5 leading-relaxed">
                        {ref.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
