import React, { useMemo, useState } from 'react';
import {
  Compass,
  Filter,
  GitFork,
  LayoutGrid,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { DOMAINS, knowledgeGraph, USE_CASES } from '../../data';
import type { Concept, ConceptLevel, DomainId, ParadigmType } from '../../types/schema';
import { ConceptIcon } from '../icons/ConceptIcon';
import { VendorLogo } from '../icons/VendorLogo';
import { RichText } from '../common/RichText';
import { KnowledgeMapCanvas } from '../map/KnowledgeMapCanvas';

const QUICK_SEARCH_PROMPTS = [
  'Bases de dados',
  'App Store',
  'IA Open-Source',
  'Agentes MCP',
  'CRM',
  'CDP',
  'Chip GPU',
  'Mainframe CDC',
  'ODL',
  'Model Armor',
];

interface DictionaryMindMapViewProps {
  query: string;
  onQueryChange: (q: string) => void;
  activeTag: string | null;
  onActiveTagChange: (tag: string | null) => void;
  focusConceptId: string | null;
  onClearFocusConcept: () => void;
  selectedConceptId: string | null;
  selectedRelationId: string | null;
  onSelectConcept: (id: string) => void;
  onSelectRelation: (id: string) => void;
  onOpenDeepDive: (concept: Concept) => void;
}

export const DictionaryMindMapView: React.FC<DictionaryMindMapViewProps> = ({
  query,
  onQueryChange,
  activeTag,
  onActiveTagChange,
  focusConceptId,
  onClearFocusConcept,
  selectedConceptId,
  selectedRelationId,
  onSelectConcept,
  onSelectRelation,
  onOpenDeepDive,
}) => {
  const [viewMode, setViewMode] = useState<'mindmap' | 'cards'>('mindmap');
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all');
  const [paradigmFilter, setParadigmFilter] = useState<ParadigmType | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<ConceptLevel | 'all'>('all');
  const [hopDepth, setHopDepth] = useState<number>(1);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [layoutDirection, setLayoutDirection] = useState<'LR' | 'TB'>('TB');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const searchBundle = useMemo(
    () =>
      knowledgeGraph.search(
        query,
        {
          domainId: domainFilter,
          paradigm: paradigmFilter,
          level: levelFilter,
          tag: activeTag,
        },
        USE_CASES
      ),
    [query, domainFilter, paradigmFilter, levelFilter, activeTag]
  );

  // Determine seeds for the dynamic Mind-Map
  const seedIds = useMemo(() => {
    if (focusConceptId && knowledgeGraph.getConcept(focusConceptId)) {
      return [focusConceptId];
    }
    if (query.trim() || activeTag || domainFilter !== 'all' || paradigmFilter !== 'all' || levelFilter !== 'all') {
      return searchBundle.seedConceptIds.length > 0
        ? searchBundle.seedConceptIds
        : [];
    }
    // Default rich starting root when nothing typed yet: "databases-root"
    return ['databases-root'];
  }, [focusConceptId, query, activeTag, domainFilter, paradigmFilter, levelFilter, searchBundle.seedConceptIds]);

  const matchedIdSet = useMemo(() => {
    if (focusConceptId) return new Set([focusConceptId]);
    if (!query.trim() && !activeTag) return new Set(seedIds);
    return new Set(searchBundle.items.slice(0, 8).map((i) => i.concept.id));
  }, [focusConceptId, query, activeTag, seedIds, searchBundle.items]);

  const subgraph = useMemo(() => {
    if (seedIds.length === 0) return { concepts: [], relations: [] };
    return knowledgeGraph.extractSubgraph(seedIds, hopDepth, expandedIds, 42);
  }, [seedIds, hopDepth, expandedIds]);

  const handleExpandNode = (conceptId: string) => {
    setExpandedIds((prev) => (prev.includes(conceptId) ? prev : [...prev, conceptId]));
  };

  const handleResetDrillDown = () => {
    setExpandedIds([]);
    setHopDepth(1);
  };

  const handleResetAll = () => {
    onQueryChange('');
    onActiveTagChange(null);
    onClearFocusConcept();
    setDomainFilter('all');
    setParadigmFilter('all');
    setLevelFilter('all');
    setExpandedIds([]);
    setHopDepth(1);
  };

  const focusConcept = focusConceptId ? knowledgeGraph.getConcept(focusConceptId) : null;

  const hasActiveFilters =
    Boolean(query.trim()) ||
    Boolean(activeTag) ||
    Boolean(focusConceptId) ||
    domainFilter !== 'all' ||
    paradigmFilter !== 'all' ||
    levelFilter !== 'all';

  return (
    <div className="flex-1 flex flex-col h-full min-w-0 bg-[#FAFAF8] overflow-hidden">
      {/* Search & Controls Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-black/[0.08] px-3.5 sm:px-7 py-3 sm:py-4 space-y-2.5 sm:space-y-3 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 sm:gap-3">
          {/* Powerful Search Input + Mobile Filter Toggle */}
          <div className="flex items-center gap-2 flex-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8C8A82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  if (focusConceptId) onClearFocusConcept();
                  setExpandedIds([]);
                  onQueryChange(e.target.value);
                }}
                placeholder='Pesquisar conceito, tag, sigla ou vendor...'
                className="w-full pl-10 pr-9 py-2 sm:py-2.5 rounded-xl bg-[#FAFAF8] border border-black/[0.1] focus:bg-white focus:border-[#111110]/40 text-sm text-[#111110] placeholder:text-[#9A9890] outline-none transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    onQueryChange('');
                    setExpandedIds([]);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className={`md:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium shrink-0 cursor-pointer ${
                showMobileFilters || hasActiveFilters
                  ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                  : 'bg-[#FAFAF8] text-[#3F3E3A] border-black/[0.1]'
              }`}
              title="Mostrar/ocultar filtros"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filtros</span>
            </button>
          </div>

          {/* Mode Toggle: Mind-Map vs Catalog Cards */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-full sm:w-auto inline-flex bg-black/[0.04] p-1 rounded-xl border border-black/[0.07]">
              <button
                type="button"
                onClick={() => setViewMode('mindmap')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'mindmap'
                    ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                    : 'text-[#63625C] hover:text-[#111110]'
                }`}
              >
                <GitFork className="w-3.5 h-3.5" />
                Mind-Map
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                    : 'text-[#63625C] hover:text-[#111110]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Dicionário ({searchBundle.items.length})
              </button>
            </div>
          </div>
        </div>

        {/* Filters + Quick Try Chips Row (collapsible on < md mobile, always open on md+ PC) */}
        <div
          className={`${
            showMobileFilters ? 'flex' : 'hidden'
          } md:flex flex-wrap items-center justify-between gap-2`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#8C8A82] uppercase tracking-[0.12em]">
              <Filter className="w-3 h-3" /> Filtros
            </span>
            <select
              value={domainFilter}
              onChange={(e) => {
                setExpandedIds([]);
                setDomainFilter(e.target.value as DomainId | 'all');
              }}
              className="text-xs font-medium bg-[#FAFAF8] border border-black/[0.09] rounded-lg px-2.5 py-1.5 text-[#3F3E3A] outline-none focus:border-[#111110]/40 cursor-pointer"
            >
              <option value="all">Todos os Domínios</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <select
              value={paradigmFilter}
              onChange={(e) => {
                setExpandedIds([]);
                setParadigmFilter(e.target.value as ParadigmType | 'all');
              }}
              className="text-xs font-medium bg-[#FAFAF8] border border-black/[0.09] rounded-lg px-2.5 py-1.5 text-[#3F3E3A] outline-none focus:border-[#111110]/40 cursor-pointer"
            >
              <option value="all">Cloud &amp; On-Prem (Todos)</option>
              <option value="Agnóstico">Agnóstico</option>
              <option value="Cloud">Cloud</option>
              <option value="On-Prem">On-Prem</option>
              <option value="Híbrido">Híbrido</option>
            </select>

            <select
              value={levelFilter}
              onChange={(e) => {
                setExpandedIds([]);
                setLevelFilter(e.target.value as ConceptLevel | 'all');
              }}
              className="text-xs font-medium bg-[#FAFAF8] border border-black/[0.09] rounded-lg px-2.5 py-1.5 text-[#3F3E3A] outline-none focus:border-[#111110]/40 cursor-pointer"
            >
              <option value="all">Todos os Níveis</option>
              <option value="Fundamental">Fundamental</option>
              <option value="Intermédio">Intermédio</option>
              <option value="Avançado">Avançado</option>
            </select>

            {activeTag && (
              <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-lg bg-[#111110] text-[#FAFAF8]">
                <Tag className="w-3 h-3 text-[#C9A86A]" />#{activeTag}
                <button
                  type="button"
                  onClick={() => onActiveTagChange(null)}
                  className="ml-0.5 hover:text-[#C9A86A] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {focusConcept && (
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-[#FBF8F1] text-[#7D5B1C] border border-[#C9A86A]/40">
                <Compass className="w-3 h-3" />
                Foco: {focusConcept.shortName}
                <button
                  type="button"
                  onClick={onClearFocusConcept}
                  className="ml-0.5 hover:text-[#111110] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetAll}
                className="text-xs font-medium text-[#63625C] hover:text-[#111110] px-2 py-1 cursor-pointer"
              >
                Limpar filtros
              </button>
            )}
          </div>

          {/* Mind-Map Depth Controls */}
          {viewMode === 'mindmap' && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#8C8A82]">Profundidade</span>
              <div className="inline-flex bg-black/[0.04] rounded-lg p-0.5 border border-black/[0.07]">
                {[1, 2, 3].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setHopDepth(d)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                      hopDepth === d
                        ? 'bg-[#111110] text-[#FAFAF8]'
                        : 'text-[#63625C] hover:text-[#111110]'
                    }`}
                  >
                    {d === 1 ? '1 salto' : d === 2 ? '2 saltos' : '3 saltos'}
                  </button>
                ))}
              </div>
              {expandedIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetDrillDown}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#63625C] hover:text-[#111110] bg-white px-2.5 py-1 rounded-lg border border-black/[0.09] cursor-pointer"
                  title="Repor expansões manuais"
                >
                  <RotateCcw className="w-3 h-3" />
                  Repor ({expandedIds.length})
                </button>
              )}
            </div>
          )}
        </div>

        {/* Quick Search Editorial Links */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] shrink-0 mr-1.5">
            Atalhos
          </span>
          {QUICK_SEARCH_PROMPTS.map((chip) => {
            const active = query.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  onClearFocusConcept();
                  onActiveTagChange(null);
                  setExpandedIds([]);
                  onQueryChange(chip);
                }}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111110] text-[#FAFAF8] border-[#111110]'
                    : 'bg-[#FAFAF8] hover:bg-black/[0.04] text-[#4A4944] hover:text-[#111110] border-black/[0.08]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area: Dynamic Mind-Map OR Dictionary Cards */}
      {viewMode === 'mindmap' ? (
        <div className="flex-1 relative min-h-0">
          {subgraph.concepts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-black/[0.04] flex items-center justify-center text-[#8C8A82] mb-3">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-xl text-[#111110]">
                Nenhum conceito encontrado para "{query}"
              </h3>
              <p className="text-xs text-[#63625C] mt-1 max-w-md">
                Tenta pesquisar por termos como "Bases de dados", "SQL", "Oracle", "Mainframe", "ODL", "Model Armor" ou limpa os filtros ativos.
              </p>
              <button
                type="button"
                onClick={handleResetAll}
                className="mt-4 px-4 py-2 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium hover:bg-[#262624] cursor-pointer"
              >
                Ver Mind-Map de Bases de Dados
              </button>
            </div>
          ) : (
            <KnowledgeMapCanvas
              concepts={subgraph.concepts}
              relations={subgraph.relations}
              selectedConceptId={selectedConceptId}
              selectedRelationId={selectedRelationId}
              matchedConceptIds={matchedIdSet}
              layoutDirection={layoutDirection}
              onToggleDirection={() =>
                setLayoutDirection((d) => (d === 'LR' ? 'TB' : 'LR'))
              }
              onSelectConcept={onSelectConcept}
              onSelectRelation={onSelectRelation}
              onExpandNeighbors={handleExpandNode}
              showExpandButtons
              mapKey={`mindmap-${seedIds.join(',')}-${hopDepth}-${expandedIds.join(',')}`}
              headerOverlay={
                <div className="bg-white/95 backdrop-blur-md border border-black/[0.08] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_16px_rgba(17,17,16,0.06)] max-w-[calc(100vw-24px)] sm:max-w-md">
                  <div className="flex items-center gap-2">
                    <GitFork className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                    <span className="text-xs font-semibold text-[#111110] truncate">
                      {focusConcept
                        ? `Mind-Map centrado em: ${focusConcept.shortName}`
                        : query.trim()
                        ? `Grafo relacional para "${query}"`
                        : activeTag
                        ? `Grafo para tag #${activeTag}`
                        : 'Mind-Map Interativo: Bases de Dados (Drill-Down)'}
                    </span>
                  </div>
                  <p className="hidden sm:block text-[11px] text-[#63625C] mt-0.5 leading-snug">
                    Clica em <strong className="text-[#111110]">+N drill-down</strong> nos cartões para expandir novas ligações na rede.
                  </p>
                </div>
              }
            />
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-800">
                {searchBundle.items.length} conceitos encontrados
                {query.trim() ? ` para "${query}"` : ''}
              </h3>
              <span className="text-xs text-slate-500">
                Clica num cartão para pré-visualizar ou abrir o Mind-Map relacional
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {searchBundle.items.map(({ concept, matchReasons }) => {
                const domain = knowledgeGraph.getDomain(concept.domainId)!;
                const connCount = knowledgeGraph.getConnectionCount(concept.id);
                const isSelected = selectedConceptId === concept.id;

                return (
                  <div
                    key={concept.id}
                    onClick={() => onSelectConcept(concept.id)}
                    className={`group rounded-2xl bg-white border p-4 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-500 ring-4 ring-indigo-500/10 shadow-md'
                        : 'border-slate-200 hover:border-indigo-300 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
                            style={{
                              backgroundColor: `${domain.color}14`,
                              borderColor: `${domain.color}30`,
                              color: domain.color,
                            }}
                          >
                            <ConceptIcon name={concept.icon} className="w-4.5 h-4.5" />
                          </div>
                          <div className="min-w-0">
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider block truncate"
                              style={{ color: domain.color }}
                            >
                              {domain.shortName}
                            </span>
                            <h4 className="text-sm font-extrabold text-slate-900 truncate group-hover:text-indigo-700">
                              {concept.name}
                            </h4>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 shrink-0">
                          {concept.paradigm}
                        </span>
                      </div>

                      <div className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">
                        <RichText text={concept.shortDescription} />
                      </div>

                      {matchReasons.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2.5">
                          {matchReasons.map((r) => (
                            <span
                              key={r}
                              className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200"
                            >
                              Match: {r}
                            </span>
                          ))}
                        </div>
                      )}

                      {concept.vendorMappings.length > 0 && (
                        <div className="flex items-center gap-1.5 mb-3">
                          {concept.vendorMappings.slice(0, 4).map((vm, i) => (
                            <VendorLogo key={`${vm.vendorId}-${i}`} vendorId={vm.vendorId} size={20} />
                          ))}
                          {concept.vendorMappings.length > 4 && (
                            <span className="text-[10px] font-semibold text-slate-400">
                              +{concept.vendorMappings.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-400">
                        {connCount} ligações · {concept.level}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewMode('mindmap');
                            setExpandedIds([]);
                            onQueryChange(concept.shortName);
                            onSelectConcept(concept.id);
                          }}
                          className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                        >
                          Mind-Map
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDeepDive(concept);
                          }}
                          className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
                        >
                          Detalhe
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
