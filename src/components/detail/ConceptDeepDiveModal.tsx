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
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { knowledgeGraph } from '../../data';
import type { Concept } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';
import { RichText } from '../common/RichText';

interface ConceptDeepDiveModalProps {
  concept: Concept;
  onClose: () => void;
  onNavigateConcept: (conceptId: string) => void;
  onExploreMindMap: (conceptId: string) => void;
  onSearchTag: (tag: string) => void;
}

export const ConceptDeepDiveModal: React.FC<ConceptDeepDiveModalProps> = ({
  concept,
  onClose,
  onNavigateConcept,
  onExploreMindMap,
  onSearchTag,
}) => {
  const domain = knowledgeGraph.getDomain(concept.domainId)!;
  const neighbors = knowledgeGraph.getNeighbors(concept.id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Colored Banner */}
        <div
          className="h-2 w-full shrink-0"
          style={{ backgroundColor: domain.color }}
        />

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: `${domain.color}14`,
                borderColor: `${domain.color}30`,
                color: domain.color,
              }}
            >
              <ConceptIcon name={concept.icon} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md"
                  style={{ backgroundColor: `${domain.color}16`, color: domain.color }}
                >
                  {domain.name}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {concept.paradigm}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  Nível: {concept.level}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {concept.name}
              </h2>
              {concept.aliases.length > 0 && (
                <p className="text-xs text-slate-500 mt-1">
                  Também conhecido por:{' '}
                  <span className="font-medium text-slate-700">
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
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200 transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              Abrir no Mind-Map
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Fechar detalhe"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Key Takeaway Banner */}
          {concept.keyTakeaway && (
            <div className="rounded-xl bg-indigo-600 text-white p-4 flex items-start gap-3 shadow-sm">
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-indigo-200" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                  Ideia-Chave para Memorizar
                </div>
                <p className="text-sm font-semibold leading-relaxed mt-0.5">
                  {concept.keyTakeaway}
                </p>
              </div>
            </div>
          )}

          {/* Core Explanation + Analogy Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                Explicação Detalhada
              </h3>
              <div className="text-sm text-slate-700 leading-relaxed">
                <RichText text={concept.shortDescription} />
              </div>
              <div className="text-sm text-slate-700 leading-relaxed">
                <RichText text={concept.deepDive} />
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-1.5">
                  <Lightbulb className="w-4 h-4" />
                  Analogia do Mundo Real
                </div>
                <div className="text-xs text-amber-950/90 leading-relaxed">
                  <RichText text={concept.businessAnalogy} />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <div className="text-xs font-bold text-slate-800 mb-1.5">
                  Porque existe / Porque é assim?
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  <RichText text={concept.whyItExists} />
                </div>
              </div>
            </div>
          </div>

          {/* Step by Step + Historical Context */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 p-4 bg-white">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                <ListChecks className="w-4 h-4 text-emerald-600" />
                Como Funciona Passo a Passo
              </h3>
              <ol className="space-y-2.5">
                {concept.howItWorks.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <RichText text={step} />
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/70">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-2.5">
                <History className="w-4 h-4 text-violet-600" />
                Contexto Histórico & Evolução
              </h3>
              <div className="text-xs text-slate-700 leading-relaxed mb-4">
                <RichText text={concept.historicalContext} />
              </div>

              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                Exemplos Reais & Banca
              </h4>
              <ul className="space-y-1.5">
                {concept.realWorldExamples.map((ex, i) => (
                  <li key={i} className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                    <span className="text-indigo-500 font-bold">•</span>
                    <RichText text={ex} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comparisons (Crucial for Oracle vs Postgres vs MySQL, ODL vs ADL, etc.) */}
          {concept.comparisons.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                <GitCompare className="w-4 h-4 text-purple-600" />
                Comparações Diretas & Quando Escolher
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {concept.comparisons.map((cmp, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-purple-200/70 bg-purple-50/40 p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-extrabold text-purple-950">
                          vs. {cmp.targetName}
                        </span>
                        {cmp.targetConceptId && knowledgeGraph.getConcept(cmp.targetConceptId) && (
                          <button
                            type="button"
                            onClick={() => onNavigateConcept(cmp.targetConceptId!)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-700 hover:text-purple-900 cursor-pointer"
                          >
                            Ver conceito <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed mb-2">
                        <RichText text={cmp.difference} />
                      </div>
                    </div>
                    <div className="text-[11.5px] font-medium text-purple-900 bg-white/80 rounded-lg px-2.5 py-1.5 border border-purple-100">
                      <strong>Quando usar:</strong> <RichText text={cmp.whenToUse} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vendor & Product Implementations */}
          {concept.vendorMappings.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Vendors & Produtos Reais no Mercado (Agnóstico → Concreto)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {concept.vendorMappings.map((vm, i) => (
                  <div
                    key={`${vm.vendorId}-${i}`}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors"
                  >
                    <VendorLogo vendorId={vm.vendorId} size={32} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {vm.productName}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                          {vm.cloudOrOnPrem}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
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
            <h3 className="text-sm font-bold text-slate-900 mb-3">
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
                    className="text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-bold ${
                          n.direction === 'outgoing' ? 'text-indigo-600' : 'text-cyan-700'
                        }`}
                      >
                        {n.direction === 'outgoing' ? (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowDownLeft className="w-3.5 h-3.5" />
                        )}
                        {n.relation.label}
                      </span>
                      <span
                        className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        style={{
                          backgroundColor: `${otherDomain.color}16`,
                          color: otherDomain.color,
                        }}
                      >
                        {otherDomain.shortName}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-800">
                      {n.otherConcept.name}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                      {n.relation.explanation}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clickable Tags */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-1">
              <Tag className="w-3.5 h-3.5" /> Tags:
            </span>
            {concept.tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  onClose();
                  onSearchTag(t);
                }}
                className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 hover:text-indigo-800 text-slate-700 transition-colors cursor-pointer"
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
