import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  GitBranch,
  Map as MapIcon,
  MessageSquareQuote,
  Pause,
  Play,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import {
  getTechnicalAnatomy,
  type TechnicalAnatomy,
} from '../../data/technicalAnatomy';
import type { Concept } from '../../types/schema';
import { RichText } from '../common/RichText';
import { ConceptIcon } from '../icons/ConceptIcon';

interface TechnicalAnatomyVisualizerProps {
  concept: Concept;
  onOpenSubmap?: (submapId: string) => void;
  compact?: boolean;
}

/**
 * Clean honest Topology & Architecture Context card rendered for concepts
 * that don't yet have a dedicated wire-level payload X-ray (never fakes terminal code).
 */
const TopologyContextCard: React.FC<{
  concept: Concept;
  onOpenSubmap?: (submapId: string) => void;
}> = ({ concept, onOpenSubmap }) => {
  const neighbors = useMemo(() => knowledgeGraph.getNeighbors(concept.id), [concept.id]);
  const incoming = neighbors.filter((n) => n.direction === 'incoming').slice(0, 3);
  const outgoing = neighbors.filter((n) => n.direction === 'outgoing').slice(0, 3);
  const primarySubmap = concept.submapIds[0];

  return (
    <div className="rounded-2xl border border-black/[0.1] bg-white overflow-hidden shadow-[0_4px_20px_-10px_rgba(17,17,16,0.06)]">
      <div className="px-5 py-4 bg-[#FAFAF8] border-b border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-1.5 text-[#63625C] font-semibold">
              <GitBranch className="w-3.5 h-3.5 text-[#C9A86A]" />
              Contexto na Arquitetura · Topologia &amp; Fluxo
            </span>
          </div>
          <h3 className="font-editorial text-lg sm:text-[20px] font-normal text-[#111110] leading-snug">
            Onde {concept.shortName} atua de ponta a ponta
          </h3>
        </div>

        {primarySubmap && onOpenSubmap && (
          <button
            type="button"
            onClick={() => onOpenSubmap(primarySubmap)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-black/[0.03] border border-black/[0.1] text-xs font-medium text-[#111110] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
          >
            <MapIcon className="w-3.5 h-3.5 text-[#63625C]" />
            <span>Ver no Sub-Mapa</span>
          </button>
        )}
      </div>

      {/* Honest Upstream -> Component -> Downstream Topology Ribbon */}
      <div className="p-5 bg-[#FAFAF8]/60 grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <div className="rounded-xl bg-white border border-black/[0.08] p-3.5 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Entradas / Dependências ({incoming.length})
          </div>
          {incoming.length > 0 ? (
            <ul className="space-y-1.5">
              {incoming.map((n) => (
                <li key={n.relation.id} className="text-xs text-[#2A2926]">
                  <span className="font-semibold text-[#111110]">{n.otherConcept.shortName}</span>
                  <span className="block text-[10.5px] font-mono text-[#63625C]">
                    → {n.relation.label}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#8C8A82]">Camada de origem / fundação arquitetural.</p>
          )}
        </div>

        <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 flex flex-col justify-between gap-2 border border-[#121211]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#C9A86A]">
              Componente Central
            </span>
            <ConceptIcon name={concept.icon} className="w-4 h-4 text-[#C9A86A]" />
          </div>
          <div>
            <div className="text-sm font-semibold">{concept.shortName}</div>
            <p className="text-[11.5px] text-[#B8B5AC] mt-1 leading-snug">{concept.oneLiner}</p>
          </div>
          <div className="text-[10px] font-mono text-[#A8A69E] pt-2 border-t border-white/10">
            {concept.paradigm} · Nível {concept.level}
          </div>
        </div>

        <div className="rounded-xl bg-white border border-black/[0.08] p-3.5 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
            Saídas / Impacto ({outgoing.length})
          </div>
          {outgoing.length > 0 ? (
            <ul className="space-y-1.5">
              {outgoing.map((n) => (
                <li key={n.relation.id} className="text-xs text-[#2A2926]">
                  <span className="font-semibold text-[#111110]">{n.otherConcept.shortName}</span>
                  <span className="block text-[10.5px] font-mono text-[#63625C]">
                    · {n.relation.label}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#8C8A82]">Camada de consumo / entrega ao negócio.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export const TechnicalAnatomyVisualizer: React.FC<TechnicalAnatomyVisualizerProps> = ({
  concept,
  onOpenSubmap,
  compact = false,
}) => {
  const customAnatomy: TechnicalAnatomy | undefined = useMemo(
    () => getTechnicalAnatomy(concept.id),
    [concept.id]
  );

  const [trackedConceptId, setTrackedConceptId] = useState(concept.id);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  if (trackedConceptId !== concept.id) {
    setTrackedConceptId(concept.id);
    setActiveIdx(0);
    setIsPlaying(false);
  }

  const stageCount = customAnatomy?.stages.length ?? 0;

  // Animated flow simulator
  useEffect(() => {
    if (!isPlaying || stageCount === 0) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev + 1 >= stageCount) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, stageCount]);

  // If no authentic wire-level anatomy exists, show honest Topology Context (never fake code!)
  if (!customAnatomy) {
    return <TopologyContextCard concept={concept} onOpenSubmap={onOpenSubmap} />;
  }

  const anatomy = customAnatomy;
  const activeStage = anatomy.stages[activeIdx] ?? anatomy.stages[0];

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeIdx >= anatomy.stages.length - 1) {
        setActiveIdx(0);
      }
      setIsPlaying(true);
    }
  };

  return (
    <div className="rounded-2xl border border-black/[0.1] bg-white overflow-hidden shadow-[0_4px_20px_-10px_rgba(17,17,16,0.08)]">
      {/* Header Bar */}
      <div className="px-5 py-4 bg-[#FAFAF8] border-b border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-1.5 text-[#7D5B1C] font-semibold">
              <Cpu className="w-3.5 h-3.5 text-[#C9A86A]" />
              Raio-X Técnico Wire-Level
            </span>
            <span className="text-[#D4D1C7]">·</span>
            <span className="text-[#63625C]">Logs, Payloads &amp; Comandos Reais</span>
          </div>
          <h3 className="font-editorial text-lg sm:text-[21px] font-normal text-[#111110] leading-snug">
            {anatomy.headline}
          </h3>
          {!compact && (
            <p className="text-xs text-[#63625C] leading-relaxed">{anatomy.realScenario}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C9A86A] fill-[#C9A86A]" />
                <span>Simular Fluxo</span>
              </>
            )}
          </button>

          {anatomy.recommendedSubmapId && onOpenSubmap && (
            <button
              type="button"
              onClick={() => onOpenSubmap(anatomy.recommendedSubmapId!)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-black/[0.03] border border-black/[0.1] text-xs font-medium text-[#111110] transition-colors cursor-pointer"
              title="Abrir o sub-mapa completo onde este mecanismo atua"
            >
              <MapIcon className="w-3.5 h-3.5 text-[#63625C]" />
              <span className="hidden sm:inline">Ver no Sub-Mapa</span>
            </button>
          )}
        </div>
      </div>

      {/* Concrete Tech Stack Strip */}
      <div className="px-5 py-2 bg-white border-b border-black/[0.06] flex items-center gap-2 overflow-x-auto no-scrollbar text-[11px] font-mono">
        <span className="text-[#8C8A82] uppercase tracking-[0.12em] text-[9.5px] shrink-0">
          Stack Real:
        </span>
        <span className="text-[#111110] whitespace-nowrap">{anatomy.concreteStack}</span>
      </div>

      {/* Interactive Visual Step-by-Step Pipeline */}
      <div
        className="p-4 sm:p-5 border-b border-black/[0.08]"
        style={{
          backgroundColor: '#FAFAF8',
          backgroundImage: 'radial-gradient(#D4D1C7 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 overflow-x-auto pb-1">
          {anatomy.stages.map((st, idx) => {
            const isActive = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <React.Fragment key={st.step}>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIdx(idx);
                  }}
                  className={`flex-1 min-w-[150px] text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-2 ${
                    isActive
                      ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-[0_12px_28px_-12px_rgba(17,17,16,0.45)] -translate-y-0.5'
                      : isPast
                      ? 'bg-white text-[#111110] border-[#C9A86A]/55 shadow-xs'
                      : 'bg-white/90 hover:bg-white text-[#111110] border-black/[0.1] hover:border-black/[0.25]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-semibold ${
                        isActive
                          ? 'text-[#C9A86A]'
                          : isPast
                          ? 'text-[#7D5B1C]'
                          : 'text-[#8C8A82]'
                      }`}
                    >
                      PASSO 0{st.step}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-white/10 text-[#C9A86A]'
                          : 'bg-[#FAFAF8] text-[#111110] border border-black/[0.07]'
                      }`}
                    >
                      <ConceptIcon name={st.icon} className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div>
                    <div
                      className={`text-xs font-semibold leading-snug ${
                        isActive ? 'text-[#FAFAF8]' : 'text-[#111110]'
                      }`}
                    >
                      {st.title}
                    </div>
                    <div
                      className={`text-[10px] mt-0.5 truncate ${
                        isActive ? 'text-[#A8A69E]' : 'text-[#8C8A82]'
                      }`}
                    >
                      {st.where}
                    </div>
                  </div>
                </button>

                {idx < anatomy.stages.length - 1 && (
                  <div
                    className={`flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      idx < activeIdx ? 'text-[#C9A86A]' : 'text-black/25'
                    }`}
                  >
                    <ArrowDown className="w-4 h-4 md:hidden" />
                    <ArrowRight className="w-4 h-4 hidden md:block" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Deep-Dive + Real Wire/Log/SQL Artifact */}
      {activeStage && (
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start bg-white">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-[#121211] text-[#C9A86A]">
                Passo 0{activeStage.step} de 0{anatomy.stages.length}
              </span>
              {activeStage.latencyOrMetric && (
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FBF8F1] text-[#7D5B1C] border border-[#C9A86A]/35">
                  {activeStage.latencyOrMetric}
                </span>
              )}
            </div>

            <h4 className="text-[15px] font-semibold text-[#111110] leading-snug">
              {activeStage.title}
            </h4>
            <div className="text-[11px] font-mono text-[#8C8A82]">{activeStage.where}</div>
            <div className="text-[13px] text-[#3F3E3A] leading-[1.65]">
              <RichText text={activeStage.summary} />
            </div>

            {/* Step Next/Prev quick buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIdx((i) => Math.max(0, i - 1));
                }}
                className="px-2.5 py-1 rounded-lg border border-black/[0.1] text-[11px] font-medium text-[#3F3E3A] disabled:opacity-35 hover:bg-[#FAFAF8] cursor-pointer disabled:cursor-default"
              >
                ← Anterior
              </button>
              <button
                type="button"
                disabled={activeIdx >= anatomy.stages.length - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIdx((i) => Math.min(anatomy.stages.length - 1, i + 1));
                }}
                className="px-2.5 py-1 rounded-lg border border-black/[0.1] text-[11px] font-medium text-[#111110] disabled:opacity-35 hover:bg-[#FAFAF8] cursor-pointer disabled:cursor-default"
              >
                Seguinte →
              </button>
            </div>
          </div>

          {/* Real Technical Artifact Terminal Plate */}
          <div className="lg:col-span-7 rounded-xl bg-[#121211] text-[#EDEBE4] border border-black/20 overflow-hidden shadow-xs">
            <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between gap-2 bg-white/[0.02]">
              <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#C9A86A]">
                {activeStage.artifactLabel}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-[#C9A86A]/60" />
              </span>
            </div>
            <pre className="p-4 text-[11.5px] sm:text-[12px] font-mono leading-[1.6] text-[#EDEBE4] overflow-x-auto whitespace-pre">
              {activeStage.artifactCode}
            </pre>
          </div>
        </div>
      )}

      {/* Executive / Director-Level Meeting Insights */}
      {anatomy.directorInsights.length > 0 && (
        <div className="px-5 py-4 bg-[#FBF8F1] border-t border-[#C9A86A]/30 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.15em] text-[#7D5B1C] font-semibold">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#C9A86A]" />
            <span>Na Reunião · O que um Staff / Principal Architect sabe e pergunta</span>
          </div>
          <ul className="space-y-1.5">
            {anatomy.directorInsights.map((tip, idx) => (
              <li
                key={idx}
                className="text-[12px] text-[#4A3712] leading-relaxed flex items-start gap-2"
              >
                <span className="font-mono text-[10px] font-bold text-[#9A742B] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>
                  <RichText text={tip} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
