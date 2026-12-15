import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookA,
  Briefcase,
  Check,
  ChevronDown,
  Compass,
  GitFork,
  Home,
  Layers,
  Map as MapIcon,
  Search,
  Sparkles,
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
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F8FAFC] text-slate-900">
      {/* Top Global Navigation Header */}
      <header className="h-14 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 z-30">
        {/* Brand (click returns to MindAtlas Initial Topics Menu!) + Topic Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleGoHome}
            className="flex items-center gap-2 text-left hover:opacity-90 transition-opacity cursor-pointer"
            title="Voltar ao Menu Inicial do MindAtlas"
          >
            <div className="w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="text-[15px] font-extrabold tracking-tight text-slate-900">
                Mind<span className="text-indigo-600">Atlas</span>
              </span>
              <div className="text-[10px] text-slate-400 font-medium hidden xl:block">
                Desmistifica o mundo, mapa a mapa
              </div>
            </div>
          </button>

          {screen === 'topic' && (
            <>
              <div className="h-5 w-px bg-slate-200 hidden sm:block" />

              {/* Universe Switcher inside Topic Mode */}
              <div className="relative" ref={universeMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsUniverseMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-indigo-50/90 hover:bg-indigo-100/90 border border-indigo-200/80 text-xs font-bold text-indigo-900 transition-colors cursor-pointer"
                  title="Trocar de Tópico ou voltar ao Menu Inicial"
                >
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{activeUniverse.shortName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />
                </button>

                {isUniverseMenuOpen && (
                  <div className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setIsUniverseMenuOpen(false);
                        handleGoHome();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 mb-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-800 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      <Home className="w-3.5 h-3.5" />
                      Ver Menu Inicial (Todos os Tópicos)
                    </button>

                    <div className="px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Universos no MindAtlas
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
                                ? 'bg-indigo-50/80 border-indigo-200 cursor-pointer'
                                : 'bg-slate-50/60 border-transparent opacity-75 cursor-default'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: u.accentColor }}
                                />
                                <span className="text-xs font-extrabold text-slate-900">
                                  {u.name}
                                </span>
                              </div>
                              {isActive ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                                  <Check className="w-3 h-3" /> Ativo
                                </span>
                              ) : (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                                  Próximo
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                              {u.tagline}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 pt-2 border-t border-slate-100 px-2.5 py-1 text-[11px] text-slate-500 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      Novos universos serão adicionados progressivamente.
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Center Navigation (Only inside Topic Workspace) */}
        {screen === 'topic' ? (
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <button
              type="button"
              onClick={() => setActiveTab('maps')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'maps'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Mapas</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('explorer')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'explorer'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GitFork className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Dicionário &</span> Mind-Map
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('acronyms')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'acronyms'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookA className="w-3.5 h-3.5" />
              <span>Siglas</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('usecases')}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'usecases'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Casos de Uso</span>
            </button>
          </nav>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Escolhe um tópico para explorar o mapa visual de conhecimento</span>
          </div>
        )}

        {/* Right Utility Actions: Global Search & Workspace Roadmap */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs text-slate-600 transition-colors cursor-pointer"
            title="Pesquisa Rápida Global (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden xl:inline">Pesquisar conceitos, siglas, vendors...</span>
            <kbd className="hidden sm:inline-block text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsRoadmapOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            title="Ver arquitetura relacional e roadmap multi-utilizador"
          >
            <UserCircle2 className="w-4 h-4 text-slate-500" />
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
