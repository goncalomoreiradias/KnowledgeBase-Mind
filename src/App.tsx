import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookA,
  Brain,
  Briefcase,
  Calculator,
  Check,
  ChevronDown,
  GitFork,
  HelpCircle,
  Home,
  Landmark,
  Layers,
  Link2,
  Map as MapIcon,
  Search,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { knowledgeGraph, SUBMAPS, UNIVERSES, USE_CASES } from './data';
import { getExamplesForSubmap } from './data/realWorldExamples';
import { AccountMenuButton } from './components/auth/AccountMenuButton';
import type {
  BankingNavigationTarget,
  BankingTab,
} from './components/banking/BankingWorkspaceView';
import { QuickPreviewDrawer } from './components/detail/QuickPreviewDrawer';
import { RelationPreviewDrawer } from './components/detail/RelationPreviewDrawer';
import {
  MindAtlasHomeView,
  type TopicDestinationTab,
} from './components/home/MindAtlasHomeView';
import { BrandMark } from './components/icons/BrandMark';
import { ConceptIcon } from './components/icons/ConceptIcon';
import { KnowledgeMapCanvas } from './components/map/KnowledgeMapCanvas';
import { CommandSearchModal } from './components/search/CommandSearchModal';
import { useLearningState } from './hooks/useLearningState';
import { useMobileEdgeSwipeBack } from './hooks/useMobileEdgeSwipeBack';
import type { BankingPillarId } from './types/banking';
import type { Concept } from './types/schema';

// Code-split heavy views & modals for faster initial load (especially on mobile)
const AcronymsHubView = lazy(() =>
  import('./components/acronyms/AcronymsHubView').then((m) => ({ default: m.AcronymsHubView }))
);
const DictionaryMindMapView = lazy(() =>
  import('./components/explorer/DictionaryMindMapView').then((m) => ({
    default: m.DictionaryMindMapView,
  }))
);
const UseCasesStudioView = lazy(() =>
  import('./components/usecases/UseCasesStudioView').then((m) => ({
    default: m.UseCasesStudioView,
  }))
);
const ActiveMemoryView = lazy(() =>
  import('./components/memory/ActiveMemoryView').then((m) => ({ default: m.ActiveMemoryView }))
);
const ConceptDeepDiveModal = lazy(() =>
  import('./components/detail/ConceptDeepDiveModal').then((m) => ({
    default: m.ConceptDeepDiveModal,
  }))
);
const RoadmapAuthModal = lazy(() =>
  import('./components/modals/RoadmapAuthModal').then((m) => ({ default: m.RoadmapAuthModal }))
);
const BankingWorkspaceView = lazy(() =>
  import('./components/banking/BankingWorkspaceView').then((m) => ({
    default: m.BankingWorkspaceView,
  }))
);
const EngineeringLabView = lazy(() =>
  import('./components/lab/EngineeringLabView').then((m) => ({
    default: m.EngineeringLabView,
  }))
);
const RealWorldExamplesModal = lazy(() =>
  import('./components/map/RealWorldExamplesModal').then((m) => ({
    default: m.RealWorldExamplesModal,
  }))
);
// NOTE: CulinaryWorkspaceView (`src/components/culinary/*` + `src/data/culinary*`) is kept
// intact in the repository as an invisible draft (`status: 'draft'` in `UNIVERSES`).

type AppScreen = 'home' | 'topic';
type ActiveUniverseId = 'it-tech' | 'banking-finance';
type AppTab = TopicDestinationTab;
type ITRoleTrack = 'all' | 'kits' | 'real-cases' | 'starter' | 'swe' | 'sre' | 'data-ai' | 'architect';

const IT_ROLE_TRACKS: { id: ITRoleTrack; label: string; submapIds?: string[] }[] = [
  { id: 'all', label: 'Todos' },
  {
    id: 'kits',
    label: 'Kits por Perfil',
    submapIds: [
      'sa-acronyms-core',
      'kit-software-backend-engineer',
      'kit-cloud-sre-platform',
      'kit-security-crypto-architect',
      'kit-data-ai-architect',
    ],
  },
  {
    id: 'real-cases',
    label: 'Casos Reais',
    submapIds: [
      'case-energy-smartgrid',
      'case-telco-iptv-5g',
      'case-digital-banking-fraud',
      'case-retail-omnichannel',
      'case-industry-mobility-health',
    ],
  },
  {
    id: 'starter',
    label: 'Início / PM',
    submapIds: ['macro-it', 'sa-acronyms-core', 'silicon-to-cloud', 'packet-journey', 'cryptography-applied', 'build-ship-app', 'databases-tree', 'enterprise-business-apps'],
  },
  {
    id: 'swe',
    label: 'Software Eng',
    submapIds: ['kit-software-backend-engineer', 'software-architecture-deep', 'cryptography-applied', 'production-internals-db-os', 'distributed-systems-internals', 'databases-tree', 'eip-integration', 'build-ship-app'],
  },
  {
    id: 'sre',
    label: 'Cloud & SRE',
    submapIds: ['kit-cloud-sre-platform', 'kit-security-crypto-architect', 'sre-resilience-finops', 'cryptography-applied', 'production-internals-db-os', 'cloud-onprem', 'devops-platform', 'cybersecurity-ai', 'networking-protocols'],
  },
  {
    id: 'data-ai',
    label: 'Dados & IA',
    submapIds: ['kit-data-ai-architect', 'data-odl-adl-edl', 'databases-tree', 'ai-ecosystem', 'ai-production-engineering'],
  },
  {
    id: 'architect',
    label: 'Architect / Staff',
    submapIds: [
      'sa-acronyms-core',
      'kit-security-crypto-architect',
      'kit-data-ai-architect',
      'kit-cloud-sre-platform',
      'kit-software-backend-engineer',
      'cryptography-applied',
      'distributed-systems-internals',
      'eip-integration',
      'sre-resilience-finops',
      'cloud-onprem',
      'ai-production-engineering',
      'case-energy-smartgrid',
      'case-telco-iptv-5g',
      'case-digital-banking-fraud',
      'case-retail-omnichannel',
      'case-industry-mobility-health',
    ],
  },
];

const VISIBLE_UNIVERSES = UNIVERSES.filter((u) => u.status !== 'draft');
const VALID_TABS = new Set<AppTab>(['maps', 'explorer', 'acronyms', 'usecases', 'lab', 'memory']);
const VALID_BANKING_TABS = new Set<BankingTab>(['panorama', 'fluxos', 'duvidas', 'glossario']);

function parseInitialRoute() {
  if (typeof window === 'undefined') {
    return {
      screen: 'home' as AppScreen,
      universeId: 'it-tech' as ActiveUniverseId,
      tab: 'maps' as AppTab,
      bankingTab: 'panorama' as BankingTab,
      submapId: SUBMAPS[0].id,
      bpId: USE_CASES[0].id,
      conceptId: null as string | null,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const universeParam = params.get('universe');
  const tabParam = params.get('tab');
  const submapParam = params.get('submap');
  const bpParam = params.get('bp');
  const conceptParam = params.get('concept');

  const isBanking = universeParam === 'banking-finance';
  const hasDeepLink = Boolean(
    isBanking ||
      universeParam === 'it-tech' ||
      tabParam ||
      submapParam ||
      bpParam ||
      conceptParam
  );

  const bankingTab: BankingTab =
    tabParam && VALID_BANKING_TABS.has(tabParam as BankingTab)
      ? (tabParam as BankingTab)
      : 'panorama';

  const tab: AppTab =
    !isBanking && tabParam && VALID_TABS.has(tabParam as AppTab)
      ? (tabParam as AppTab)
      : bpParam
      ? 'usecases'
      : 'maps';
  const submapId =
    submapParam && SUBMAPS.some((s) => s.id === submapParam) ? submapParam : SUBMAPS[0].id;
  const bpId =
    bpParam && USE_CASES.some((u) => u.id === bpParam) ? bpParam : USE_CASES[0].id;
  const conceptId =
    !isBanking && conceptParam && knowledgeGraph.getConcept(conceptParam) ? conceptParam : null;

  return {
    screen: (hasDeepLink ? 'topic' : 'home') as AppScreen,
    universeId: (isBanking ? 'banking-finance' : 'it-tech') as ActiveUniverseId,
    tab,
    bankingTab,
    submapId,
    bpId,
    conceptId,
  };
}

const ViewLoader = () => (
  <div className="flex-1 flex items-center justify-center bg-[#FAFAF8]">
    <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
      <span className="w-2 h-2 rounded-full bg-[#C9A86A] atlas-pulse-subtle" />
      <span>A carregar vista...</span>
    </div>
  </div>
);

export function App() {
  const initialRoute = useMemo(() => parseInitialRoute(), []);
  const [screen, setScreen] = useState<AppScreen>(initialRoute.screen);
  const [activeUniverseId, setActiveUniverseId] = useState<ActiveUniverseId>(
    initialRoute.universeId
  );
  const [activeTab, setActiveTab] = useState<AppTab>(initialRoute.tab);
  const [activeBankingTab, setActiveBankingTab] = useState<BankingTab>(
    initialRoute.bankingTab
  );
  const [bankingNavTarget, setBankingNavTarget] = useState<BankingNavigationTarget | null>(null);
  const [activeSubmapId, setActiveSubmapId] = useState<string>(initialRoute.submapId);
  const [activeRoleTrack, setActiveRoleTrack] = useState<ITRoleTrack>('all');
  const [mapDirectionOverrides, setMapDirectionOverrides] = useState<
    Record<string, 'LR' | 'TB'>
  >({});

  // Multi-universe selector popover
  const [isUniverseMenuOpen, setIsUniverseMenuOpen] = useState(false);
  const universeMenuRef = useRef<HTMLDivElement>(null);

  // Two-tier concept & clickable relation selection state
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(
    initialRoute.conceptId
  );
  const [selectedRelationId, setSelectedRelationId] = useState<string | null>(null);
  const [deepDiveConcept, setDeepDiveConcept] = useState<Concept | null>(() =>
    initialRoute.conceptId ? knowledgeGraph.getConcept(initialRoute.conceptId) ?? null : null
  );

  // Dictionary & Mind-Map Explorer state
  const [explorerQuery, setExplorerQuery] = useState<string>('');
  const [explorerTag, setExplorerTag] = useState<string | null>(null);
  const [explorerFocusConceptId, setExplorerFocusConceptId] = useState<string | null>(null);

  // Use Cases Studio state
  const [activeUseCaseId, setActiveUseCaseId] = useState<string>(initialRoute.bpId);

  // Modals & Share feedback
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);
  const [isRealExamplesOpen, setIsRealExamplesOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const isRestoringFromPopState = useRef(false);
  const hasMountedHistory = useRef(false);

  // Sync URL & Browser History so mobile swipe-back (left edge) & Back button work naturally
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isRestoringFromPopState.current) {
      isRestoringFromPopState.current = false;
      return;
    }

    let nextUrl = window.location.pathname;
    if (screen === 'topic') {
      const params = new URLSearchParams();
      if (activeUniverseId === 'banking-finance') {
        params.set('universe', 'banking-finance');
        params.set('tab', activeBankingTab);
      } else {
        params.set('tab', activeTab);
        if (activeTab === 'maps') params.set('submap', activeSubmapId);
        if (activeTab === 'usecases') params.set('bp', activeUseCaseId);
        if (deepDiveConcept) params.set('concept', deepDiveConcept.id);
      }
      nextUrl = `${window.location.pathname}?${params.toString()}`;
    }

    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (!hasMountedHistory.current) {
      hasMountedHistory.current = true;
      if (currentUrl !== nextUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
      return;
    }

    if (currentUrl !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  }, [
    screen,
    activeUniverseId,
    activeTab,
    activeBankingTab,
    activeSubmapId,
    activeUseCaseId,
    deepDiveConcept,
  ]);

  // Listen to browser Back / iOS & Android edge-swipe popstate
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      isRestoringFromPopState.current = true;
      const route = parseInitialRoute();
      setScreen(route.screen);
      setActiveUniverseId(route.universeId);
      setActiveTab(route.tab);
      setActiveBankingTab(route.bankingTab);
      setActiveSubmapId(route.submapId);
      setActiveUseCaseId(route.bpId);
      setSelectedConceptId(null);
      setSelectedRelationId(null);
      setDeepDiveConcept(
        route.conceptId ? knowledgeGraph.getConcept(route.conceptId) ?? null : null
      );
      setIsSearchOpen(false);
      setIsRoadmapOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Direct touch fallback: left-edge swipe closes active overlays/modals on mobile
  useMobileEdgeSwipeBack(() => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      return;
    }
    if (isRoadmapOpen) {
      setIsRoadmapOpen(false);
      return;
    }
    if (deepDiveConcept) {
      setDeepDiveConcept(null);
      return;
    }
    if (selectedConceptId) {
      setSelectedConceptId(null);
      return;
    }
    if (selectedRelationId) {
      setSelectedRelationId(null);
      return;
    }
  }, Boolean(isSearchOpen || isRoadmapOpen || deepDiveConcept || selectedConceptId || selectedRelationId));

  const handleCopyShareLink = () => {
    if (typeof window === 'undefined') return;
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2200);
  };

  // Personal Active Memory / Mastery telemetry
  const { state: learningState } = useLearningState();
  const reviewBadgeCount = useMemo(
    () =>
      Object.values(learningState.conceptMastery).filter((s) => s === 'review').length,
    [learningState.conceptMastery]
  );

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

  const activeUniverse =
    UNIVERSES.find((u) => u.id === activeUniverseId) ?? UNIVERSES[0];

  const activeSubmap = useMemo(
    () => SUBMAPS.find((s) => s.id === activeSubmapId) ?? SUBMAPS[0],
    [activeSubmapId]
  );

  const visibleSubmaps = useMemo(() => {
    const track = IT_ROLE_TRACKS.find((t) => t.id === activeRoleTrack);
    if (!track?.submapIds) return SUBMAPS;
    const allowed = new Set(track.submapIds);
    return SUBMAPS.filter((s) => allowed.has(s.id));
  }, [activeRoleTrack]);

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
    setActiveUniverseId('it-tech');
    setActiveTab(tab);
    setSelectedConceptId(null);
    setSelectedRelationId(null);
    setScreen('topic');
  };

  const handleEnterBankingTopic = (
    tab: BankingTab = 'panorama',
    target?: BankingNavigationTarget
  ) => {
    setActiveUniverseId('banking-finance');
    setActiveBankingTab(tab);
    if (target) {
      setBankingNavTarget(target);
    }
    setSelectedConceptId(null);
    setSelectedRelationId(null);
    setDeepDiveConcept(null);
    setScreen('topic');
  };

  const handleSelectBankingFromSearch = (
    pillarId: BankingPillarId,
    topicId: string,
    questionId?: string
  ) => {
    handleEnterBankingTopic('panorama', {
      pillarId,
      topicId,
      questionId: questionId ?? null,
    });
  };

  const handleSelectBankingGlossaryFromSearch = (termQuery: string) => {
    handleEnterBankingTopic('glossario', {
      glossaryQuery: termQuery,
    });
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
    setActiveUniverseId('it-tech');
    setActiveTab('explorer');
    setScreen('topic');
  };

  const handleSearchTagInMindMap = (tag: string) => {
    setExplorerFocusConceptId(null);
    setExplorerQuery('');
    setExplorerTag(tag);
    setActiveUniverseId('it-tech');
    setActiveTab('explorer');
    setScreen('topic');
  };

  const handleSearchQueryInMindMap = (query: string) => {
    setExplorerFocusConceptId(null);
    setExplorerTag(null);
    setExplorerQuery(query);
    setActiveUniverseId('it-tech');
    setActiveTab('explorer');
    setScreen('topic');
  };

  const isBankingTheme = screen === 'topic' && activeUniverseId === 'banking-finance';

  return (
    <div
      className={`h-[100dvh] w-screen flex flex-col overflow-hidden ${
        isBankingTheme ? 'bg-[#F6F3EC] text-[#10201B]' : 'bg-[#FAFAF8] text-[#111110]'
      }`}
    >
      {/* Top Global Navigation Header */}
      <header
        className={`h-14 px-3.5 sm:px-7 flex items-center justify-between gap-2 sm:gap-3 shrink-0 z-30 transition-colors duration-300 ${
          screen === 'home'
            ? 'bg-[#FAFAF8]/85 backdrop-blur-md border-b border-black/[0.06]'
            : isBankingTheme
            ? 'bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#0B1F1A]/[0.1]'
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
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    isBankingTheme
                      ? 'bg-[#0B1F1A] hover:bg-[#13322A] border-[#0B1F1A] text-[#F6F3EC]'
                      : 'bg-black/[0.035] hover:bg-black/[0.065] border-black/[0.07] text-[#111110]'
                  }`}
                  title="Trocar de Universo ou voltar ao Início"
                >
                  {isBankingTheme ? (
                    <Landmark className="w-3.5 h-3.5 text-[#D4B475]" />
                  ) : (
                    <Layers className="w-3.5 h-3.5 text-[#63625C]" />
                  )}
                  <span>{activeUniverse.shortName}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 ${isBankingTheme ? 'text-[#9CB5AC]' : 'text-[#8C8A82]'}`}
                  />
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
                      {VISIBLE_UNIVERSES.map((u) => {
                        const isActive = u.status === 'active';
                        const isCurrent = u.id === activeUniverseId;
                        return (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => {
                              setIsUniverseMenuOpen(false);
                              if (u.id === 'it-tech') handleEnterITTopic('maps');
                              if (u.id === 'banking-finance') handleEnterBankingTopic('panorama');
                            }}
                            className={`w-full text-left p-2.5 rounded-xl border transition-colors ${
                              isCurrent
                                ? u.id === 'banking-finance'
                                  ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A] cursor-pointer'
                                  : 'bg-[#121211] text-[#FAFAF8] border-[#121211] cursor-pointer'
                                : isActive
                                ? 'bg-[#FAFAF8] hover:bg-black/[0.04] border-black/[0.08] cursor-pointer'
                                : 'bg-transparent border-transparent opacity-50 cursor-default'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-xs font-semibold ${
                                  isCurrent ? 'text-[#FAFAF8]' : 'text-[#111110]'
                                }`}
                              >
                                {u.name}
                              </span>
                              {isCurrent ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#D4B475]">
                                  <Check className="w-3 h-3" /> Atual
                                </span>
                              ) : isActive ? (
                                <span className="text-[10px] font-mono uppercase tracking-wider text-[#63625C]">
                                  Abrir →
                                </span>
                              ) : (
                                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82]">
                                  Em breve
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-[11px] mt-1 leading-snug ${
                                isCurrent ? 'text-[#B8C7C1]' : 'text-[#63625C]'
                              }`}
                            >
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

        {/* Center Navigation (Adapts dynamically to active Universe!) */}
        {screen === 'topic' && activeUniverseId === 'it-tech' && (
          <nav className="hidden md:flex items-center gap-0.5 bg-black/[0.035] p-1 rounded-xl border border-black/[0.06] shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('maps')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'maps'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Mapas</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('explorer')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'explorer'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <GitFork className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden 2xl:inline">Dicionário &amp;</span>
              <span>Mind-Map</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('acronyms')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'acronyms'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <BookA className="w-3.5 h-3.5 shrink-0" />
              <span>Siglas</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedConceptId(null);
                setSelectedRelationId(null);
                setActiveTab('usecases');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'usecases'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 shrink-0" />
              <span>Blueprints</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedConceptId(null);
                setSelectedRelationId(null);
                setActiveTab('lab');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'lab'
                  ? 'bg-white text-[#111110] shadow-[0_1px_3px_rgba(17,17,16,0.08)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <Calculator
                className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'lab' ? 'text-[#C9A86A]' : ''}`}
              />
              <span>Lab</span>
              <span className="hidden xl:inline">&amp; Prod</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedConceptId(null);
                setSelectedRelationId(null);
                setActiveTab('memory');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'memory'
                  ? 'bg-[#121211] text-[#FAFAF8] shadow-[0_1px_3px_rgba(17,17,16,0.18)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              <Brain
                className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'memory' ? 'text-[#C9A86A]' : ''}`}
              />
              <span>Memória</span>
              {reviewBadgeCount > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    activeTab === 'memory'
                      ? 'bg-white/15 text-[#C9A86A]'
                      : 'bg-[#C9A86A]/20 text-[#7D5B1C]'
                  }`}
                >
                  {reviewBadgeCount}
                </span>
              )}
            </button>
          </nav>
        )}

        {/* Center Navigation for EDITION II: BANCA & MERCADOS FINANCEIROS */}
        {screen === 'topic' && activeUniverseId === 'banking-finance' && (
          <nav className="hidden md:flex items-center gap-0.5 bg-[#0B1F1A]/[0.06] p-1 rounded-xl border border-[#0B1F1A]/[0.09]">
            {(
              [
                { id: 'panorama' as BankingTab, label: 'Visão de Todo', icon: Landmark },
                { id: 'fluxos' as BankingTab, label: 'Circuitos', icon: Workflow },
                { id: 'duvidas' as BankingTab, label: 'Banco de Dúvidas', icon: HelpCircle },
                { id: 'glossario' as BankingTab, label: 'Rácios & Lab', icon: Calculator },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isAct = activeBankingTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveBankingTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                    isAct
                      ? 'bg-[#0B1F1A] text-[#F6F3EC] shadow-[0_2px_8px_rgba(11,31,26,0.2)]'
                      : 'text-[#4C5B55] hover:text-[#10201B]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${isAct ? 'text-[#D4B475]' : 'text-[#0F4C3A]/75'}`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Utility Actions: Global Search, Copy Deep-Link & Workspace Roadmap */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {screen === 'topic' && (
            <button
              type="button"
              onClick={handleCopyShareLink}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 cursor-pointer ${
                linkCopied
                  ? 'bg-[#121211] text-[#C9A86A] border-[#121211]'
                  : 'bg-white hover:bg-black/[0.03] border-black/[0.08] text-[#63625C] hover:text-[#111110]'
              }`}
              title="Copiar link direto para partilhar esta vista"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">Link copiado</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Partilhar</span>
                </>
              )}
            </button>
          )}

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

          <AccountMenuButton />
        </div>
      </header>

      {/* SCREEN 1: MINDATLAS INITIAL TOPICS MENU */}
      {screen === 'home' ? (
        <MindAtlasHomeView
          onEnterITTopic={handleEnterITTopic}
          onEnterBankingTopic={(tab) => handleEnterBankingTopic(tab ?? 'panorama')}
          onQuickSearch={handleSearchQueryInMindMap}
          onOpenRoadmap={() => setIsRoadmapOpen(true)}
        />
      ) : activeUniverseId === 'banking-finance' ? (
        /* SCREEN 2B: EDITION II — BANCA & MERCADOS FINANCEIROS WORKSPACE */
        <Suspense fallback={<ViewLoader />}>
          <BankingWorkspaceView
            activeTab={activeBankingTab}
            onChangeTab={setActiveBankingTab}
            externalTarget={bankingNavTarget}
          />
        </Suspense>
      ) : (
        /* SCREEN 2A: EDITION I — IT & TECNOLOGIA WORKSPACE */
        <div className="flex-1 flex min-h-0 overflow-hidden relative">
          {/* TAB 1: CURATED INTERACTIVE MAPS */}
          {activeTab === 'maps' && (
            <div className="flex-1 flex min-w-0 h-full overflow-hidden">
              {/* Left Sub-Map Rail */}
              <aside className="w-64 xl:w-72 bg-white border-r border-black/[0.08] flex flex-col shrink-0 hidden md:flex">
                <div className="px-4 py-3.5 border-b border-black/[0.07] bg-[#FAFAF8]/70 space-y-2.5">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                      Sub-Mapas · {activeUniverse.shortName} ({visibleSubmaps.length}/{SUBMAPS.length})
                    </div>
                    <p className="text-[11px] text-[#63625C] mt-0.5">
                      Filtra por perfil ou explora todos os mapas
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {IT_ROLE_TRACKS.map((track) => {
                      const isSel = activeRoleTrack === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => {
                            setActiveRoleTrack(track.id);
                            if (track.submapIds && !track.submapIds.includes(activeSubmap.id)) {
                              setActiveSubmapId(track.submapIds[0]);
                              setSelectedConceptId(null);
                              setSelectedRelationId(null);
                            }
                          }}
                          className={`text-[10px] font-medium px-2 py-1 rounded-md border transition-colors cursor-pointer ${
                            isSel
                              ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                              : 'bg-white hover:bg-black/[0.03] text-[#63625C] border-black/[0.08]'
                          }`}
                        >
                          {track.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
                  {visibleSubmaps.map((sm) => {
                    const isActive = sm.id === activeSubmap.id;
                    const smMastered = sm.conceptIds.filter(
                      (id) => learningState.conceptMastery[id] === 'mastered'
                    ).length;
                    const smPct =
                      sm.conceptIds.length > 0
                        ? Math.round((smMastered / sm.conceptIds.length) * 100)
                        : 0;
                    return (
                      <button
                        key={sm.id}
                        type="button"
                        onClick={() => {
                          setActiveSubmapId(sm.id);
                          setSelectedConceptId(null);
                          setSelectedRelationId(null);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 cursor-pointer ${
                          isActive
                            ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                            : 'bg-white border-transparent hover:bg-[#FAFAF8] hover:border-black/[0.08]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              backgroundColor: isActive
                                ? 'rgba(255,255,255,0.08)'
                                : `${sm.accentColor}12`,
                              color: isActive ? '#C9A86A' : sm.accentColor,
                            }}
                          >
                            <ConceptIcon name={sm.icon} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`text-xs font-semibold truncate ${
                                  isActive ? 'text-[#FAFAF8]' : 'text-[#111110]'
                                }`}
                              >
                                {sm.shortTitle}
                              </span>
                              {smMastered > 0 ? (
                                <span
                                  className={`text-[9.5px] font-mono shrink-0 ${
                                    isActive ? 'text-[#C9A86A]' : 'text-[#63625C]'
                                  }`}
                                >
                                  {smMastered}/{sm.conceptIds.length}
                                </span>
                              ) : sm.badge ? (
                                <span
                                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                                    isActive
                                      ? 'bg-white/10 text-[#C9A86A]'
                                      : 'bg-[#FAFAF8] border border-black/[0.08] text-[#8C8A82]'
                                  }`}
                                >
                                  {sm.badge}
                                </span>
                              ) : null}
                            </div>
                            <p
                              className={`text-[11px] leading-snug mt-0.5 line-clamp-2 ${
                                isActive ? 'text-[#A8A69E]' : 'text-[#63625C]'
                              }`}
                            >
                              {sm.subtitle}
                            </p>
                            {smPct > 0 && (
                              <div
                                className={`h-[2px] w-full rounded-full mt-2 overflow-hidden ${
                                  isActive ? 'bg-white/15' : 'bg-black/[0.06]'
                                }`}
                              >
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${smPct}%`,
                                    backgroundColor: isActive ? '#C9A86A' : '#111110',
                                  }}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Mobile Sub-Map Selector Bar + Map Canvas */}
              <div className="flex-1 flex flex-col min-w-0 h-full">
                <div className="md:hidden bg-white border-b border-black/[0.08] px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                  {SUBMAPS.map((sm) => (
                    <button
                      key={sm.id}
                      type="button"
                      onClick={() => {
                        setActiveSubmapId(sm.id);
                        setSelectedConceptId(null);
                        setSelectedRelationId(null);
                      }}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg border shrink-0 cursor-pointer ${
                        sm.id === activeSubmap.id
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                          : 'bg-[#FAFAF8] text-[#4A4944] border-black/[0.08]'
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
                      <div className="bg-white/95 backdrop-blur-md border border-black/[0.08] rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_16px_rgba(17,17,16,0.06)] max-w-[calc(100vw-24px)] sm:max-w-xl space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: activeSubmap.accentColor }}
                              />
                              <h1 className="font-editorial text-[14.5px] sm:text-[18px] font-normal text-[#111110] truncate">
                                {activeSubmap.title}
                              </h1>
                            </div>
                            <p className="hidden sm:block text-[11px] text-[#63625C] mt-0.5 leading-snug line-clamp-2">
                              {activeSubmap.description}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsRealExamplesOpen(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-[11px] font-medium shrink-0 transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                            <span>
                              Exemplos Reais ({getExamplesForSubmap(activeSubmap.id).length})
                            </span>
                          </button>
                        </div>
                      </div>
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DICTIONARY & DYNAMIC MIND-MAP DRILL-DOWN EXPLORER */}
          {activeTab === 'explorer' && (
            <Suspense fallback={<ViewLoader />}>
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
            </Suspense>
          )}

          {/* TAB 3: SIGLAS & ACRÓNIMOS PARA SOLUTION ARCHITECTS */}
          {activeTab === 'acronyms' && (
            <Suspense fallback={<ViewLoader />}>
              <AcronymsHubView
                onSelectConcept={handleSelectConcept}
                onOpenDeepDive={(c) => setDeepDiveConcept(c)}
                onExploreMindMap={handleExploreMindMapForConcept}
                onOpenSaSubmap={() => handleEnterITTopic('maps', 'sa-acronyms-core')}
                onOpenSubmap={(submapId) => handleEnterITTopic('maps', submapId)}
              />
            </Suspense>
          )}

          {/* TAB 4: BLUEPRINTS STUDIO */}
          {activeTab === 'usecases' && (
            <Suspense fallback={<ViewLoader />}>
              <UseCasesStudioView
                activeUseCaseId={activeUseCaseId}
                onChangeUseCaseId={setActiveUseCaseId}
                onSelectConcept={handleSelectConcept}
              />
            </Suspense>
          )}

          {/* TAB 5: ENGINEERING LAB & PRODUCTION SURVIVAL */}
          {activeTab === 'lab' && (
            <Suspense fallback={<ViewLoader />}>
              <EngineeringLabView
                onOpenConceptDeepDive={(c) => {
                  setSelectedRelationId(null);
                  setSelectedConceptId(c.id);
                  setDeepDiveConcept(c);
                }}
              />
            </Suspense>
          )}

          {/* TAB 6: ACTIVE MEMORY, MASTERY & PROJECT BOOKMARKS */}
          {activeTab === 'memory' && (
            <Suspense fallback={<ViewLoader />}>
              <ActiveMemoryView
                onSelectConcept={handleSelectConcept}
                onOpenDeepDive={(c) => setDeepDiveConcept(c)}
                onOpenSubmap={(submapId) => handleEnterITTopic('maps', submapId)}
                onOpenBlueprint={(bpId) => {
                  setActiveUseCaseId(bpId);
                  setActiveTab('usecases');
                }}
              />
            </Suspense>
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

      {/* MOBILE BOTTOM NAVIGATION BAR (Adapts dynamically to active Universe!) */}
      {screen === 'topic' && activeUniverseId === 'it-tech' && (
        <nav
          aria-label="Navegação móvel IT"
          className="md:hidden shrink-0 bg-white/95 backdrop-blur-md border-t border-black/[0.08] px-1 pt-1.5 pb-1.5 safe-bottom z-30"
        >
          <div className="grid grid-cols-6 gap-0.5">
            {[
              { id: 'maps' as AppTab, label: 'Mapas', icon: MapIcon },
              { id: 'explorer' as AppTab, label: 'Mind-Map', icon: GitFork },
              { id: 'acronyms' as AppTab, label: 'Siglas', icon: BookA },
              { id: 'usecases' as AppTab, label: 'Blueprints', icon: Briefcase },
              { id: 'lab' as AppTab, label: 'Lab', icon: Calculator },
              { id: 'memory' as AppTab, label: 'Memória', icon: Brain },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedConceptId(null);
                    setSelectedRelationId(null);
                  }}
                  className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#121211] text-[#FAFAF8]'
                      : 'text-[#63625C] hover:text-[#111110]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive && item.id === 'memory' ? 'text-[#C9A86A]' : ''
                    }`}
                  />
                  <span className="text-[10px] font-medium leading-none">{item.label}</span>
                  {item.id === 'memory' && reviewBadgeCount > 0 && (
                    <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#C9A86A]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {screen === 'topic' && activeUniverseId === 'banking-finance' && (
        <nav
          aria-label="Navegação móvel Banca & Mercados"
          className="md:hidden shrink-0 bg-[#F6F3EC]/95 backdrop-blur-md border-t border-[#0B1F1A]/[0.1] px-1.5 pt-1.5 pb-1.5 safe-bottom z-30"
        >
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'panorama' as BankingTab, label: 'Visão Geral', icon: Landmark },
              { id: 'fluxos' as BankingTab, label: 'Circuitos', icon: Workflow },
              { id: 'duvidas' as BankingTab, label: 'Dúvidas', icon: HelpCircle },
              { id: 'glossario' as BankingTab, label: 'Rácios', icon: Calculator },
            ].map((item) => {
              const Icon = item.icon;
              const isAct = activeBankingTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveBankingTab(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                    isAct
                      ? 'bg-[#0B1F1A] text-[#F6F3EC]'
                      : 'text-[#4C5B55] hover:text-[#10201B]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isAct ? 'text-[#D4B475]' : ''}`} />
                  <span className="text-[10px] font-medium leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* TIER 2 CONCEPT FULL DEEP-DIVE MODAL */}
      {deepDiveConcept && (
        <Suspense fallback={null}>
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
            onOpenSubmap={(submapId) => handleEnterITTopic('maps', submapId)}
          />
        </Suspense>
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
          setActiveUniverseId('it-tech');
          setScreen('topic');
        }}
        onSearchQueryInMindMap={handleSearchQueryInMindMap}
        onSelectUseCase={(uc) => {
          setActiveUseCaseId(uc.id);
          setActiveUniverseId('it-tech');
          setActiveTab('usecases');
          setScreen('topic');
        }}
        onSelectBankingTopic={handleSelectBankingFromSearch}
        onSelectBankingGlossary={handleSelectBankingGlossaryFromSearch}
      />

      {/* SCALABILITY & MULTI-UNIVERSE ROADMAP MODAL */}
      {isRoadmapOpen && (
        <Suspense fallback={null}>
          <RoadmapAuthModal
            isOpen={isRoadmapOpen}
            onClose={() => setIsRoadmapOpen(false)}
          />
        </Suspense>
      )}

      {/* REAL-WORLD VISUAL EXAMPLES MODAL INSIDE OPENED MAPS */}
      {isRealExamplesOpen && (
        <Suspense fallback={null}>
          <RealWorldExamplesModal
            isOpen={isRealExamplesOpen}
            submapId={activeSubmap.id}
            submapTitle={activeSubmap.shortTitle}
            onClose={() => setIsRealExamplesOpen(false)}
            onSelectConcept={(conceptId) => {
              const target = knowledgeGraph.getConcept(conceptId);
              if (target) {
                setSelectedRelationId(null);
                setSelectedConceptId(conceptId);
                setDeepDiveConcept(target);
              }
            }}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
