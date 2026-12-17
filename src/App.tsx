import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookA,
  Briefcase,
  Check,
  ChevronDown,
  GitFork,
  Home,
  Layers,
  Map as MapIcon,
  Search,
  UserCircle2,
} from 'lucide-react';
import { knowledgeGraph, SUBMAPS, UNIVERSES, USE_CASES } from './data';
import { AcronymsHubView } from './components/acronyms/AcronymsHubView';
import { ConceptDeepDiveModal } from './components/detail/ConceptDeepDiveModal';
import { QuickPreviewDrawer } from './components/detail/QuickPreviewDrawer';
import { RelationPreviewDrawer } from './components/detail/RelationPreviewDrawer';
import { DictionaryMindMapView } from './components/explorer/DictionaryMindMapView';
import {
  MindAtlasHomeView,
  type TopicDestinationTab,
} from './components/home/MindAtlasHomeView';
import { BrandMark } from './components/icons/BrandMark';
import { ConceptIcon } from './components/icons/ConceptIcon';
import { KnowledgeMapCanvas } from './components/map/KnowledgeMapCanvas';
import { RoadmapAuthModal } from './components/modals/RoadmapAuthModal';
import { CommandSearchModal } from './components/search/CommandSearchModal';
import { UseCasesStudioView } from './components/usecases/UseCasesStudioView';
import type { Concept } from './types/schema';

type AppScreen = 'home' | 'topic';
type AppTab = TopicDestinationTab;

export function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeTab, setActiveTab] = useState<AppTab>('maps');
  const [activeSubmapId, setActiveSubmapId] = useState<string>(SUBMAPS[0].id);
  const [mapDirectionOverrides, setMapDirectionOverrides] = useState<
    Record<string, 'LR' | 'TB'>
  >({});

  // Multi-universe selector popover
  const [isUniverseMenuOpen, setIsUniverseMenuOpen] = useState(false);
  const universeMenuRef = useRef<HTMLDivElement>(null);

  // Two-tier concept & clickable relation selection state
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [selectedRelationId, setSelectedRelationId] = useState<string | null>(null);
  const [deepDiveConcept, setDeepDiveConcept] = useState<Concept | null>(null);

  // Dictionary & Mind-Map Explorer state
  const [explorerQuery, setExplorerQuery] = useState<string>('');
  const [explorerTag, setExplorerTag] = useState<string | null>(null);
  const [explorerFocusConceptId, setExplorerFocusConceptId] = useState<string | null>(null);

  // Use Cases Studio state
  const [activeUseCaseId, setActiveUseCaseId] = useState<string>(USE_CASES[0].id);

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close universe dropdown on outside click
  useEffect(() => {
    if (!isUniverseMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        universeMenuRef.current &&
        !universeMenuRef.current.contains(e.target as Node)
      ) {
        setIsUniverseMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUniverseMenuOpen]);

  const activeUniverse = UNIVERSES[0];

  const activeSubmap = useMemo(
    () => SUBMAPS.find((s) => s.id === activeSubmapId) ?? SUBMAPS[0],
    [activeSubmapId]
  );

  const submapGraphData = useMemo(() => {
    const idSet = new Set(activeSubmap.conceptIds);
    const concepts = activeSubmap.conceptIds
      .map((id) => knowledgeGraph.getConcept(id))
      .filter((c): c is Concept => Boolean(c));
    const relations = knowledgeGraph.relations.filter(
      (r) => idSet.has(r.sourceId) && idSet.has(r.targetId)
    );
    return { concepts, relations };
  }, [activeSubmap]);

  const selectedConcept = useMemo(
    () => (selectedConceptId ? knowledgeGraph.getConcept(selectedConceptId) ?? null : null),
    [selectedConceptId]
  );

  const selectedRelation = useMemo(
    () =>
      selectedRelationId
        ? knowledgeGraph.relations.find((r) => r.id === selectedRelationId) ?? null
        : null,
    [selectedRelationId]
  );

  const currentMapDirection: 'LR' | 'TB' =
    mapDirectionOverrides[activeSubmap.id] ?? activeSubmap.layoutDirection;

  const handleGoHome = () => {
    setSelectedConceptId(null);
    setSelectedRelationId(null);
    setScreen('home');
  };

  const handleEnterITTopic = (tab: AppTab = 'maps', submapId?: string) => {
    if (submapId) setActiveSubmapId(submapId);
    setActiveTab(tab);
    setSelectedConceptId(null);
    setSelectedRelationId(null);
    setScreen('topic');
  };

  const handleSelectConcept = (conceptId: string) => {
    setSelectedRelationId(null);
    setSelectedConceptId(conceptId);
  };

  const handleSelectRelation = (relationId: string) => {
    setSelectedConceptId(null);
    setSelectedRelationId(relationId);
  };

  const handleToggleSubmapDirection = () => {
    setMapDirectionOverrides((prev) => ({
      ...prev,
      [activeSubmap.id]: currentMapDirection === 'LR' ? 'TB' : 'LR',
    }));
  };

  const handleExploreMindMapForConcept = (conceptId: string) => {
    setExplorerQuery('');
    setExplorerTag(null);
    setExplorerFocusConceptId(conceptId);
    setSelectedRelationId(null);
    setSelectedConceptId(conceptId);
    setActiveTab('explorer');
    setScreen('topic');
  };

  const handleSearchTagInMindMap = (tag: string) => {
    setExplorerFocusConceptId(null);
    setExplorerQuery('');
    setExplorerTag(tag);
    setActiveTab('explorer');
    setScreen('topic');
  };

  const handleSearchQueryInMindMap = (query: string) => {
    setExplorerFocusConceptId(null);
    setExplorerTag(null);
    setExplorerQuery(query);
    setActiveTab('explorer');
    setScreen('topic');
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#FAFAF8] text-[#111110]">
      {/* Top Global Navigation Header */}
      <header
        className={`h-14 px-4 sm:px-7 flex items-center justify-between gap-3 shrink-0 z-30 transition-colors duration-300 ${
          screen === 'home'
            ? 'bg-[#FAFAF8]/85 backdrop-blur-md border-b border-black/[0.06]'
            : 'bg-white/95 backdrop-blur-md border-b border-black/[0.08]'
        }`}
      >
        {/* Brand (click returns to MindAtlas Home) + Topic Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleGoHome}
            className="group flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
            title="Voltar ao Início do MindAtlas"
          >
            <BrandMark className="w-8 h-8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
            <div className="leading-none">
              <span className="text-[15.5px] font-semibold tracking-[-0.02em] text-[#111110]">
                Mind<span className="font-editorial italic font-normal text-[17.5px] ml-[1px]">Atlas</span>
              </span>
            </div>
          </button>

          {screen === 'topic' && (
            <>
              <div className="h-4 w-px bg-black/[0.1] hidden sm:block" />

              {/* Universe Switcher inside Topic Mode */}
              <div className="relative" ref={universeMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsUniverseMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/[0.035] hover:bg-black/[0.065] border border-black/[0.07] text-xs font-medium text-[#111110] transition-colors cursor-pointer"
                  title="Trocar de Universo ou voltar ao Início"
                >
                  <Layers className="w-3.5 h-3.5 text-[#63625C]" />
                  <span>{activeUniverse.shortName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#8C8A82]" />
                </button>

                {isUniverseMenuOpen && (
                  <div className="atlas-fade absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-[0_16px_48px_-12px_rgba(17,17,16,0.16)] border border-black/[0.08] p-2 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setIsUniverseMenuOpen(false);
                        handleGoHome();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 mb-1.5 rounded-xl bg-[#FAFAF8] hover:bg-black/[0.04] text-[#111110] text-xs font-medium border border-black/[0.07] transition-colors cursor-pointer"
                    >
                      <Home className="w-3.5 h-3.5 text-[#63625C]" />
                      Voltar ao Início (Todos os Universos)
                    </button>

                    <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                      Edições MindAtlas
                    </div>
                    <div className="space-y-1">
                      {UNIVERSES.map((u) => {
                        const isActive = u.status === 'active';
                        return (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => setIsUniverseMenuOpen(false)}
                            className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                              isActive
                                ? 'bg-[#FAFAF8] border-black/[0.1] cursor-pointer'
                                : 'bg-transparent border-transparent opacity-55 cursor-default'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#111110]">
                                {u.name}
                              </span>
                              {isActive ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#111110]">
                                  <Check className="w-3 h-3" /> Ativo
                                </span>
                              ) : (
                                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82]">
                                  Em breve
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#63625C] mt-1 leading-snug">
                              {u.tagline}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Center Navigation (Only inside Topic Workspace — intentionally clean on Home) */}
        {screen === 'topic' && (
          <nav className="flex items-center gap-0.5 bg-black/[0.035] p-1 rounded-xl border border-black/[0.06]">
            <button
              type="button"
              onClick={() => setActiveTab('maps')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === 'maps'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Mapas</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('explorer')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === 'explorer'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Dicionário &</span> Mind-Map
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('acronyms')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === 'acronyms'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <BookA className="w-3.5 h-3.5" />
              <span>Siglas</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('usecases')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeTab === 'usecases'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Blueprints</span>
            </button>
          </nav>
        )}

        {/* Right Utility Actions: Global Search & Workspace Roadmap */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-white hover:bg-black/[0.02] border border-black/[0.08] text-xs text-[#63625C] hover:text-[#111110] transition-all duration-200 cursor-pointer shadow-[0_1px_2px_rgba(17,17,16,0.03)]"
            title="Pesquisa Rápida Global (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#8C8A82]" />
            <span className="hidden xl:inline">Pesquisar...</span>
            <kbd className="hidden sm:inline-block text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#FAFAF8] border border-black/[0.08] text-[#63625C]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsRoadmapOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-transparent hover:bg-black/[0.04] border border-transparent hover:border-black/[0.07] text-xs font-medium text-[#63625C] hover:text-[#111110] transition-all duration-200 cursor-pointer"
            title="Ver arquitetura relacional e roadmap multi-utilizador"
          >
            <UserCircle2 className="w-4 h-4 text-[#63625C]" />
            <span className="hidden sm:inline">Workspace</span>
          </button>
        </div>
      </header>

      {/* SCREEN 1: MINDATLAS INITIAL TOPICS MENU */}
      {screen === 'home' ? (
        <MindAtlasHomeView
          onEnterITTopic={handleEnterITTopic}
          onQuickSearch={handleSearchQueryInMindMap}
          onOpenRoadmap={() => setIsRoadmapOpen(true)}
        />
      ) : (
        /* SCREEN 2: ACTIVE TOPIC WORKSPACE (IT & TECNOLOGIA) */
        <div className="flex-1 flex min-h-0 overflow-hidden relative">
          {/* TAB 1: CURATED INTERACTIVE MAPS */}
          {activeTab === 'maps' && (
            <div className="flex-1 flex min-w-0 h-full overflow-hidden">
              {/* Left Sub-Map Rail */}
              <aside className="w-64 xl:w-72 bg-white border-r border-slate-200 flex flex-col shrink-0 hidden md:flex">
                <div className="px-4 py-3 border-b border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Sub-Mapas · {activeUniverse.shortName} ({SUBMAPS.length})
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Do chip de silício à Cloud, Mobile, IA, Dados e Siglas SA
                  </p>
                </div>
                <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
                  {SUBMAPS.map((sm) => {
                    const isActive = sm.id === activeSubmap.id;
                    return (
                      <button
                        key={sm.id}
                        type="button"
                        onClick={() => {
                          setActiveSubmapId(sm.id);
                          setSelectedConceptId(null);
                          setSelectedRelationId(null);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-indigo-50/90 border-indigo-300 shadow-xs'
                            : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              backgroundColor: `${sm.accentColor}16`,
                              color: sm.accentColor,
                            }}
                          >
                            <ConceptIcon name={sm.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`text-xs font-extrabold truncate ${
                                  isActive ? 'text-indigo-950' : 'text-slate-800'
                                }`}
                              >
                                {sm.shortTitle}
                              </span>
                              {sm.badge && (
                                <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                                  {sm.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-2">
                              {sm.subtitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Mobile Sub-Map Selector Bar + Map Canvas */}
              <div className="flex-1 flex flex-col min-w-0 h-full">
                <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto shrink-0">
                  {SUBMAPS.map((sm) => (
                    <button
                      key={sm.id}
                      type="button"
                      onClick={() => {
                        setActiveSubmapId(sm.id);
                        setSelectedConceptId(null);
                        setSelectedRelationId(null);
                      }}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border shrink-0 cursor-pointer ${
                        sm.id === activeSubmap.id
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {sm.shortTitle}
                    </button>
                  ))}
                </div>

                <div className="flex-1 min-h-0 relative">
                  <KnowledgeMapCanvas
                    concepts={submapGraphData.concepts}
                    relations={submapGraphData.relations}
                    selectedConceptId={selectedConceptId}
                    selectedRelationId={selectedRelationId}
                    layoutDirection={currentMapDirection}
                    onToggleDirection={handleToggleSubmapDirection}
                    onSelectConcept={handleSelectConcept}
                    onSelectRelation={handleSelectRelation}
                    mapKey={`submap-${activeSubmap.id}`}
                    headerOverlay={
                      <div className="bg-white/95 backdrop-blur border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm max-w-lg">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: activeSubmap.accentColor }}
                          />
                          <h1 className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                            {activeSubmap.title}
                          </h1>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                          {activeSubmap.description}
                        </p>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DICTIONARY & DYNAMIC MIND-MAP DRILL-DOWN EXPLORER */}
          {activeTab === 'explorer' && (
            <DictionaryMindMapView
              query={explorerQuery}
              onQueryChange={setExplorerQuery}
              activeTag={explorerTag}
              onActiveTagChange={setExplorerTag}
              focusConceptId={explorerFocusConceptId}
              onClearFocusConcept={() => setExplorerFocusConceptId(null)}
              selectedConceptId={selectedConceptId}
              selectedRelationId={selectedRelationId}
              onSelectConcept={handleSelectConcept}
              onSelectRelation={handleSelectRelation}
              onOpenDeepDive={(c) => setDeepDiveConcept(c)}
            />
          )}

          {/* TAB 3: SIGLAS & ACRÓNIMOS PARA SOLUTION ARCHITECTS */}
          {activeTab === 'acronyms' && (
            <AcronymsHubView
              onSelectConcept={handleSelectConcept}
              onExploreMindMap={handleExploreMindMapForConcept}
              onOpenSaSubmap={() => handleEnterITTopic('maps', 'sa-acronyms-core')}
            />
          )}

          {/* TAB 4: USE CASES & REAL SOLUTIONS STUDIO */}
          {activeTab === 'usecases' && (
            <UseCasesStudioView
              activeUseCaseId={activeUseCaseId}
              onChangeUseCaseId={setActiveUseCaseId}
              onSelectConcept={handleSelectConcept}
            />
          )}

          {/* TIER 1 CONCEPT QUICK PREVIEW DRAWER */}
          {selectedConcept && (
            <QuickPreviewDrawer
              concept={selectedConcept}
              onClose={() => setSelectedConceptId(null)}
              onOpenDeepDive={(c) => setDeepDiveConcept(c)}
              onSelectConcept={handleSelectConcept}
              onExploreMindMap={handleExploreMindMapForConcept}
              onSearchTag={handleSearchTagInMindMap}
            />
          )}

          {/* CLICKABLE RELATION INSPECTOR DRAWER */}
          {!selectedConcept && selectedRelation && (
            <RelationPreviewDrawer
              relation={selectedRelation}
              onClose={() => setSelectedRelationId(null)}
              onSelectConcept={handleSelectConcept}
              onExploreMindMap={handleExploreMindMapForConcept}
            />
          )}
        </div>
      )}

      {/* TIER 2 CONCEPT FULL DEEP-DIVE MODAL */}
      {deepDiveConcept && (
        <ConceptDeepDiveModal
          concept={deepDiveConcept}
          onClose={() => setDeepDiveConcept(null)}
          onNavigateConcept={(id) => {
            const next = knowledgeGraph.getConcept(id);
            if (next) {
              setSelectedRelationId(null);
              setSelectedConceptId(id);
              setDeepDiveConcept(next);
            }
          }}
          onExploreMindMap={handleExploreMindMapForConcept}
          onSearchTag={handleSearchTagInMindMap}
        />
      )}

      {/* GLOBAL COMMAND SEARCH MODAL (Ctrl+K) */}
      <CommandSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectConceptMindMap={(c) => handleExploreMindMapForConcept(c.id)}
        onSelectConceptDeepDive={(c) => {
          setSelectedRelationId(null);
          setSelectedConceptId(c.id);
          setDeepDiveConcept(c);
          setScreen('topic');
        }}
        onSearchQueryInMindMap={handleSearchQueryInMindMap}
        onSelectUseCase={(uc) => {
          setActiveUseCaseId(uc.id);
          setActiveTab('usecases');
          setScreen('topic');
        }}
      />

      {/* SCALABILITY & MULTI-UNIVERSE ROADMAP MODAL */}
      <RoadmapAuthModal
        isOpen={isRoadmapOpen}
        onClose={() => setIsRoadmapOpen(false)}
      />
    </div>
  );
}

export default App;
