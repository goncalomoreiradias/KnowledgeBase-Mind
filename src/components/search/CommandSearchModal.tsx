import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookA, Briefcase, GitFork, Search, Tag, X } from 'lucide-react';
import { ACRONYMS, knowledgeGraph, USE_CASES } from '../../data';
import { normalizeText } from '../../engine/graphEngine';
import type { Concept, UseCase } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectConceptMindMap: (concept: Concept) => void;
  onSelectConceptDeepDive: (concept: Concept) => void;
  onSearchQueryInMindMap: (query: string) => void;
  onSelectUseCase: (useCase: UseCase) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectConceptMindMap,
  onSelectConceptDeepDive,
  onSearchQueryInMindMap,
  onSelectUseCase,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(
    () => knowledgeGraph.search(query, {}, USE_CASES),
    [query]
  );

  const matchedAcronyms = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return [];
    return ACRONYMS.filter((a) =>
      normalizeText(`${a.acronym} ${a.fullNameEn} ${a.meaningPt} ${a.explanation}`).includes(q)
    ).slice(0, 5);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/50 backdrop-blur-[3px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_32px_80px_-20px_rgba(17,17,16,0.45)] border border-black/[0.1] overflow-hidden flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/[0.08]">
          <Search className="w-4.5 h-4.5 text-[#8C8A82] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                onSearchQueryInMindMap(query.trim());
                onClose();
              }
            }}
            placeholder='Pesquisar conceitos, siglas ou serviços Cloud (ex: "GKE", "AKS", "Bases de dados", "ODL", "Model Armor")...'
            className="flex-1 text-sm text-[#111110] placeholder:text-[#9A9890] outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {query.trim() && (
            <button
              type="button"
              onClick={() => {
                onSearchQueryInMindMap(query.trim());
                onClose();
              }}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <GitFork className="w-4 h-4 text-[#C9A86A]" />
                <span className="text-xs font-medium">
                  Gerar Mind-Map Relacional para "{query.trim()}" ({results.items.length} resultados)
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
            </button>
          )}

          {/* Matched Acronyms (GKE, AKS, S3, RTO, CDP, etc.) */}
          {matchedAcronyms.length > 0 && (
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1.5 flex items-center gap-1">
                <BookA className="w-3 h-3" /> Siglas & Serviços Cloud ({matchedAcronyms.length})
              </div>
              <div className="space-y-1">
                {matchedAcronyms.map((ac) => {
                  const linked = ac.conceptId ? knowledgeGraph.getConcept(ac.conceptId) : undefined;
                  return (
                    <button
                      key={ac.acronym}
                      type="button"
                      onClick={() => {
                        if (linked) {
                          onSelectConceptMindMap(linked);
                        } else {
                          onSearchQueryInMindMap(ac.acronym);
                        }
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-sky-50/70 border border-transparent hover:border-sky-200 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[11px] font-extrabold px-2 py-1 rounded-lg bg-slate-900 text-white shrink-0">
                          {ac.acronym}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {ac.meaningPt} <span className="font-normal text-slate-400">({ac.fullNameEn})</span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {ac.explanation}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Concepts */}
          {results.items.length > 0 && (
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1.5">
                Conceitos do Dicionário ({results.items.length})
              </div>
              <div className="space-y-1">
                {results.items.slice(0, 7).map(({ concept, matchReasons }) => {
                  const domain = knowledgeGraph.getDomain(concept.domainId)!;
                  return (
                    <div
                      key={concept.id}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConceptMindMap(concept);
                          onClose();
                        }}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${domain.color}16`,
                            color: domain.color,
                          }}
                        >
                          <ConceptIcon name={concept.icon} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {concept.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {domain.shortName} · {concept.oneLiner}
                          </div>
                        </div>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {matchReasons[0] && (
                          <span className="hidden sm:inline text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                            {matchReasons[0]}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onSelectConceptDeepDive(concept);
                            onClose();
                          }}
                          className="text-[11px] font-medium px-2 py-1 rounded-lg bg-[#FAFAF8] hover:bg-[#121211] text-[#3F3E3A] hover:text-[#FAFAF8] border border-black/[0.08] cursor-pointer"
                        >
                          Ler
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Blueprints */}
          {results.matchedUseCases.length > 0 && (
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1.5">
                Blueprints & Arquiteturas de Referência
              </div>
              <div className="space-y-1">
                {results.matchedUseCases.map((uc) => (
                  <button
                    key={uc.id}
                    type="button"
                    onClick={() => {
                      onSelectUseCase(uc);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {uc.title}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {uc.folder} · {uc.options.length} opções arquiteturais com logos reais
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {results.suggestedTags.length > 0 && (
            <div className="px-2">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                <Tag className="w-3 h-3" /> Tags Relacionadas
              </div>
              <div className="flex flex-wrap gap-1.5">
                {results.suggestedTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onSearchQueryInMindMap(tag);
                      onClose();
                    }}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#FAFAF8] hover:bg-[#121211] text-[#4A4944] hover:text-[#FAFAF8] border border-black/[0.08] cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
          <span>Enter → Abrir Mind-Map da pesquisa</span>
          <span>ESC → Fechar</span>
        </div>
      </div>
    </div>
  );
};
