import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FolderOpen,
  FolderPlus,
  Gauge,
  HelpCircle,
  Layers,
  Lightbulb,
  Plus,
  Scale,
  Search,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { knowledgeGraph, USE_CASES } from '../../data';
import { normalizeText } from '../../engine/graphEngine';
import { NotesRepository } from '../../engine/notesRepository';
import { useLearningState } from '../../hooks/useLearningState';
import type {
  BlueprintSector,
  CustomUseCaseFolder,
  UseCase,
  UserIdeaNote,
} from '../../types/schema';
import { BlueprintDecisionWizard } from '../blueprints/BlueprintDecisionWizard';
import { RichText } from '../common/RichText';
import { VendorLogo } from '../icons/VendorLogo';

const ALL_SECTORS: (BlueprintSector | 'Todos')[] = [
  'Todos',
  'Banca & Finanças',
  'Retalho & E-Commerce',
  'Telecom & Media',
  'Energia & Utilities',
  'Aviação & Mobilidade',
  'Indústria & IoT',
  'Saúde & Pharma',
  'SaaS & Tech',
  'Seguros',
  'Setor Público',
];

const LAYER_STYLES: Record<string, string> = {
  Origem: 'bg-slate-100 text-slate-700 border-slate-300',
  'Ingestão / Rede': 'bg-cyan-50 text-cyan-800 border-cyan-200',
  Segurança: 'bg-rose-50 text-rose-800 border-rose-200',
  Processamento: 'bg-black/[0.045] text-[#111110] border-black/[0.12]',
  Armazenamento: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Consumo / Governação': 'bg-amber-50 text-amber-800 border-amber-200',
};

const NOTE_KIND_META: Record<
  UserIdeaNote['kind'],
  { bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Ideia: { bg: 'bg-[#FBF8F1] text-[#6B4E16] border-[#C9A86A]/45', icon: Lightbulb },
  Dúvida: { bg: 'bg-amber-50 text-amber-800 border-amber-200', icon: HelpCircle },
  Decisão: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: ShieldCheck },
  Risco: { bg: 'bg-rose-50 text-rose-700 border-rose-200', icon: AlertTriangle },
};

interface UseCasesStudioViewProps {
  activeUseCaseId: string;
  onChangeUseCaseId: (id: string) => void;
  onSelectConcept: (conceptId: string) => void;
}

export const UseCasesStudioView: React.FC<UseCasesStudioViewProps> = ({
  activeUseCaseId,
  onChangeUseCaseId,
  onSelectConcept,
}) => {
  const [notes, setNotes] = useState<UserIdeaNote[]>(() => NotesRepository.getAllNotes());
  const [customFolders, setCustomFolders] = useState<CustomUseCaseFolder[]>(() =>
    NotesRepository.getCustomFolders()
  );
  const [sectorFilter, setSectorFilter] = useState<BlueprintSector | 'Todos'>('Todos');
  const [bpSearch, setBpSearch] = useState('');
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isMobileCatalogOpen, setIsMobileCatalogOpen] = useState(false);
  const [adrExportedFeedback, setAdrExportedFeedback] = useState(false);
  const { isBlueprintBookmarked, toggleBlueprintBookmark } = useLearningState();

  // New note form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteKind, setNoteKind] = useState<UserIdeaNote['kind']>('Ideia');

  // New custom folder form state
  const [showNewFolderForm, setShowNewFolderForm] = useState(false);
  const [newFolderTitle, setNewFolderTitle] = useState('');
  const [newFolderDesc, setNewFolderDesc] = useState('');

  const filteredBlueprints = useMemo(() => {
    const q = normalizeText(bpSearch);
    return USE_CASES.filter((bp) => {
      if (sectorFilter !== 'Todos' && !bp.sectors.includes(sectorFilter)) return false;
      if (!q) return true;
      const blob = normalizeText(
        `${bp.title} ${bp.shortTitle} ${bp.folder} ${bp.summary} ${bp.tags.join(' ')} ${bp.sectors.join(' ')}`
      );
      return blob.includes(q);
    });
  }, [sectorFilter, bpSearch]);

  const activeUseCase: UseCase | undefined = useMemo(
    () => USE_CASES.find((u) => u.id === activeUseCaseId),
    [activeUseCaseId]
  );

  const activeCustomFolder: CustomUseCaseFolder | undefined = useMemo(
    () => customFolders.find((f) => f.id === activeUseCaseId),
    [customFolders, activeUseCaseId]
  );

  const activeOption = activeUseCase
    ? activeUseCase.options[selectedOptionIdx] ?? activeUseCase.options[0]
    : undefined;

  const activeStep = useMemo(() => {
    if (!activeOption) return undefined;
    return (
      activeOption.steps.find((s) => s.id === selectedStepId) ?? activeOption.steps[0]
    );
  }, [activeOption, selectedStepId]);

  const activeNotes = useMemo(
    () => notes.filter((n) => n.useCaseId === activeUseCaseId),
    [notes, activeUseCaseId]
  );

  const handleSelectUseCase = (id: string) => {
    onChangeUseCaseId(id);
    setSelectedOptionIdx(0);
    setSelectedStepId(null);
    setIsMobileCatalogOpen(false);
  };

  const handleExportAdrMarkdown = () => {
    if (!activeUseCase || !activeOption) return;
    const today = new Date().toISOString().slice(0, 10);
    const mdLines: string[] = [
      `# ADR — ${activeUseCase.title}`,
      ``,
      `- **Data:** ${today}`,
      `- **Categoria Blueprint:** ${activeUseCase.folder}`,
      `- **Setores Aplicáveis:** ${activeUseCase.sectors.join(', ')}`,
      `- **Opção Arquitetural Selecionada:** ${activeOption.name}`,
      `- **Latência:** ${activeOption.latency} | **Custo:** ${activeOption.costProfile} | **Complexidade:** ${activeOption.complexity}`,
      ``,
      `## 1. Contexto & Problema`,
      activeUseCase.summary,
      ``,
      activeUseCase.businessContext,
      ``,
      `## 2. NFRs & Metas de Referência`,
      ...activeUseCase.targetNfrs.map((n) => `- ${n}`),
      ``,
      `## 3. Princípios Basilares`,
      ...activeUseCase.principles.map((p, i) => `${i + 1}. ${p}`),
      ``,
      `## 4. Decisão Arquitetural (${activeOption.name})`,
      `**Recomendado para:** ${activeOption.recommendedFor}`,
      ``,
      `### Etapas do Fluxo`,
      ...activeOption.steps.map(
        (s) =>
          `${s.order}. **${s.title}** (${s.productName}${
            s.protocolOrMechanism ? ` · ${s.protocolOrMechanism}` : ''
          }) — ${s.description}`
      ),
      ``,
      `### Vantagens`,
      ...activeOption.pros.map((p) => `- ✅ ${p}`),
      ``,
      `### Trade-offs & Consequências`,
      ...activeOption.cons.map((c) => `- ⚠️ ${c}`),
      ``,
      `## 5. Provas Reais na Indústria`,
      ...activeUseCase.realWorldProofs.map(
        (pr) => `- **${pr.reference}** (${pr.sector}): ${pr.outcome}`
      ),
      ``,
      `## 6. Anti-Padrões a Evitar`,
      ...activeUseCase.antiPatterns.map((ap) => `- ❌ ${ap}`),
    ];

    if (activeNotes.length > 0) {
      mdLines.push(``, `## 7. Notas, Dúvidas & Decisões da Equipa`);
      for (const n of activeNotes) {
        mdLines.push(`- **[${n.kind}] ${n.title}:** ${n.content}`);
      }
    }

    mdLines.push(``, `---`, `*Gerado a partir do MindAtlas — Base de Conhecimento Visual de Arquitetura*`);

    const content = mdLines.join('\n');
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ADR-${activeUseCase.id}-${today}.md`;
    a.click();
    URL.revokeObjectURL(url);

    navigator.clipboard?.writeText(content).catch(() => {});
    setAdrExportedFeedback(true);
    setTimeout(() => setAdrExportedFeedback(false), 2600);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    const created = NotesRepository.addNote({
      useCaseId: activeUseCaseId,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      kind: noteKind,
    });
    setNotes((prev) => [created, ...prev]);
    setNoteTitle('');
    setNoteContent('');
  };

  const handleDeleteNote = (id: string) => {
    const next = NotesRepository.deleteNote(id);
    setNotes(next);
  };

  const handleCreateCustomFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderTitle.trim()) return;
    const created = NotesRepository.addCustomFolder(
      newFolderTitle.trim(),
      newFolderDesc.trim() || 'Pasta pessoal para organizar ideias, dúvidas e decisões de arquitetura.'
    );
    setCustomFolders((prev) => [created, ...prev]);
    setNewFolderTitle('');
    setNewFolderDesc('');
    setShowNewFolderForm(false);
    handleSelectUseCase(created.id);
  };

  // Group filtered blueprints by folder
  const groupedBlueprints = useMemo(() => {
    const map = new Map<string, UseCase[]>();
    for (const bp of filteredBlueprints) {
      if (!map.has(bp.folder)) map.set(bp.folder, []);
      map.get(bp.folder)!.push(bp);
    }
    return Array.from(map.entries());
  }, [filteredBlueprints]);

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full min-h-0 min-w-0 bg-[#FAFAF8] overflow-hidden relative">
      {/* Mobile / Tablet Sticky Blueprint Switcher Bar (< lg) */}
      <div className="lg:hidden shrink-0 bg-white border-b border-black/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-2 z-20">
        <button
          type="button"
          onClick={() => setIsMobileCatalogOpen(true)}
          className="flex-1 min-w-0 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-left cursor-pointer"
        >
          <Layers className="w-4 h-4 text-[#C9A86A] shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#8C8A82]">
              Catálogo · {USE_CASES.length} Blueprints
            </div>
            <div className="text-xs font-semibold text-[#111110] truncate">
              {activeUseCase?.shortTitle ?? activeCustomFolder?.title ?? 'Escolher Blueprint'}
            </div>
          </div>
          <span className="text-[10.5px] font-mono text-[#63625C] shrink-0">Trocar</span>
        </button>

        <button
          type="button"
          onClick={() => setIsWizardOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#121211] text-[#FAFAF8] text-xs font-medium shrink-0 cursor-pointer"
          title="Guia Interativo de Decisão"
        >
          <Compass className="w-3.5 h-3.5 text-[#C9A86A]" />
          <span>Guia</span>
        </button>
      </div>

      {/* Mobile Slide-Over Backdrop (< lg) */}
      {isMobileCatalogOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-[#111110]/45 backdrop-blur-[2px]"
          onClick={() => setIsMobileCatalogOpen(false)}
        />
      )}

      {/* Left Sidebar: Desktop Permanent Rail (lg:flex) OR Mobile Slide-Over Drawer */}
      <aside
        className={`${
          isMobileCatalogOpen
            ? 'fixed inset-y-0 left-0 z-50 flex w-[88vw] max-w-[340px] shadow-2xl'
            : 'hidden'
        } lg:static lg:z-auto lg:flex lg:w-76 xl:w-84 lg:shadow-none bg-white border-r border-black/[0.08] flex-col shrink-0`}
      >
        <div className="p-4 border-b border-black/[0.07] space-y-2.5 bg-[#FAFAF8]/60">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[13px] font-semibold text-[#111110] flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#C9A86A]" />
                Blueprints ({USE_CASES.length})
              </h2>
              <p className="text-[11px] text-[#63625C] mt-0.5">
                Arquiteturas transversais com provas reais &amp; vendors
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowNewFolderForm((v) => !v)}
                className="p-2 rounded-xl bg-white hover:bg-black/[0.04] text-[#111110] border border-black/[0.09] transition-colors cursor-pointer"
                title="Criar nova pasta pessoal de Blueprint / Ideias"
              >
                <FolderPlus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsMobileCatalogOpen(false)}
                className="lg:hidden p-2 rounded-xl bg-white text-[#63625C] hover:text-[#111110] border border-black/[0.09] cursor-pointer"
                aria-label="Fechar catálogo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Decision Wizard CTA — Obsidian Quiet Luxury */}
          <button
            type="button"
            onClick={() => setIsWizardOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#C9A86A]" />
            Guia de Decisão: Qual escolher?
          </button>

          {/* Instant Search inside Blueprints */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8C8A82] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={bpSearch}
              onChange={(e) => setBpSearch(e.target.value)}
              placeholder="Filtrar (ex: EIP, EDP, OMS, ML)..."
              className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-white border border-black/[0.09] focus:border-[#111110]/40 text-xs text-[#111110] placeholder:text-[#9A9890] outline-none"
            />
            {bpSearch && (
              <button
                type="button"
                onClick={() => setBpSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8C8A82] hover:text-[#111110] cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sector Filter */}
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#8C8A82] shrink-0" />
            <select
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value as BlueprintSector | 'Todos')}
              className="flex-1 text-xs font-medium bg-white border border-black/[0.09] rounded-lg px-2 py-1.5 text-[#3F3E3A] outline-none focus:border-[#111110]/40 cursor-pointer"
            >
              {ALL_SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s === 'Todos' ? `Todos os Setores (${USE_CASES.length} Blueprints)` : `Setor: ${s}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Create new custom folder inline form */}
        {showNewFolderForm && (
          <form
            onSubmit={handleCreateCustomFolder}
            className="p-3 bg-[#FAFAF8] border-b border-black/[0.08] space-y-2"
          >
            <div className="text-[11px] font-semibold text-[#111110]">
              Nova Pasta Pessoal de Blueprint / Ideias
            </div>
            <input
              type="text"
              value={newFolderTitle}
              onChange={(e) => setNewFolderTitle(e.target.value)}
              placeholder="Ex: Blueprint Open Banking PSD3"
              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.1] text-xs outline-none focus:border-[#111110]/40"
              required
            />
            <input
              type="text"
              value={newFolderDesc}
              onChange={(e) => setNewFolderDesc(e.target.value)}
              placeholder="Objetivo / contexto breve..."
              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.1] text-xs outline-none focus:border-[#111110]/40"
            />
            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowNewFolderForm(false)}
                className="text-[11px] font-medium text-[#63625C] px-2 py-1 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="text-[11px] font-medium bg-[#111110] text-[#FAFAF8] px-3 py-1 rounded-lg hover:bg-[#262624] cursor-pointer"
              >
                Criar Pasta
              </button>
            </div>
          </form>
        )}

        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {groupedBlueprints.map(([folderName, list]) => (
            <div key={folderName}>
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] px-2 mb-1.5 flex items-center gap-1.5">
                <FolderOpen className="w-3 h-3 text-[#9A9890]" />
                {folderName}
              </div>
              <div className="space-y-1">
                {list.map((bp) => {
                  const isActive = bp.id === activeUseCaseId;
                  const noteCount = notes.filter((n) => n.useCaseId === bp.id).length;
                  const saved = isBlueprintBookmarked(bp.id);
                  return (
                    <button
                      key={bp.id}
                      type="button"
                      onClick={() => handleSelectUseCase(bp.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                          : 'bg-white border-transparent hover:bg-[#FAFAF8] hover:border-black/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold leading-snug ${
                            isActive ? 'text-[#FAFAF8]' : 'text-[#111110]'
                          }`}
                        >
                          {bp.shortTitle}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          {saved && (
                            <Bookmark
                              className={`w-3 h-3 ${
                                isActive
                                  ? 'fill-[#C9A86A] text-[#C9A86A]'
                                  : 'fill-[#C9A86A] text-[#C9A86A]'
                              }`}
                            />
                          )}
                          {noteCount > 0 && (
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                                isActive
                                  ? 'bg-white/15 text-[#C9A86A]'
                                  : 'bg-[#FBF8F1] text-[#7D5B1C]'
                              }`}
                            >
                              {noteCount}
                            </span>
                          )}
                        </div>
                      </div>
                      <div
                        className={`text-[10.5px] mt-0.5 truncate ${
                          isActive ? 'text-[#A8A69E]' : 'text-[#63625C]'
                        }`}
                      >
                        {bp.options.length} {bp.options.length === 1 ? 'opção' : 'opções'} ·{' '}
                        {bp.sectors.slice(0, 2).join(', ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* User Custom Folders */}
          {customFolders.length > 0 && (
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] px-2 mb-1.5 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" />
                Os Meus Blueprints ({customFolders.length})
              </div>
              <div className="space-y-1">
                {customFolders.map((cf) => {
                  const isActive = cf.id === activeUseCaseId;
                  const noteCount = notes.filter((n) => n.useCaseId === cf.id).length;
                  return (
                    <button
                      key={cf.id}
                      type="button"
                      onClick={() => handleSelectUseCase(cf.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                          : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {cf.title}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {noteCount}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {cf.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className="flex-1 overflow-y-auto p-3.5 sm:p-6 lg:p-7 min-w-0">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Case 1: Principal-Grade Built-in Architectural Blueprint */}
          {activeUseCase && activeOption && (
            <>
              {/* Title, Sectors, NFRs & Context */}
              <div className="bg-white rounded-2xl border border-black/[0.08] p-6 sm:p-7 shadow-[0_2px_12px_rgba(17,17,16,0.03)] space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em]">
                      <span className="text-[#111110] font-medium">
                        Blueprint · {activeUseCase.folder}
                      </span>
                      <span className="text-[#D4D1C7]">·</span>
                      <span className="text-[#8C8A82]">
                        {activeUseCase.options.length}{' '}
                        {activeUseCase.options.length === 1
                          ? 'Arquitetura de Referência'
                          : 'Opções Comparáveis'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleBlueprintBookmark(activeUseCase.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                          isBlueprintBookmarked(activeUseCase.id)
                            ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                            : 'bg-[#FAFAF8] hover:bg-black/[0.04] text-[#3F3E3A] border-black/[0.1]'
                        }`}
                        title="Guardar Blueprint no Caderno de Projeto"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            isBlueprintBookmarked(activeUseCase.id)
                              ? 'fill-[#C9A86A] text-[#C9A86A]'
                              : ''
                          }`}
                        />
                        {isBlueprintBookmarked(activeUseCase.id) ? 'Guardado' : 'Guardar'}
                      </button>

                      <button
                        type="button"
                        onClick={handleExportAdrMarkdown}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          adrExportedFeedback
                            ? 'bg-[#121211] text-[#C9A86A] border-[#121211]'
                            : 'bg-[#FAFAF8] hover:bg-black/[0.04] text-[#111110] border-black/[0.1]'
                        }`}
                        title="Descarrega e copia um documento ADR em Markdown pronto para Confluence, Notion ou Git"
                      >
                        {adrExportedFeedback ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            ADR Exportado &amp; Copiado
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5 text-[#63625C]" />
                            Exportar ADR (.md)
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <h1 className="font-editorial text-2xl sm:text-[32px] font-normal text-[#111110] leading-tight">
                    {activeUseCase.title}
                  </h1>
                  <div className="text-[14px] text-[#4A4944] mt-2.5 leading-[1.65]">
                    <RichText text={activeUseCase.summary} />
                  </div>
                </div>

                {/* Cross-Sector Applicability + Target NFRs */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#63625C]" />
                      Setores onde este Blueprint é Pedra Basilar
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeUseCase.sectors.map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setSectorFilter(sec)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white hover:bg-[#111110] hover:text-[#FAFAF8] text-[#3F3E3A] border border-black/[0.08] transition-colors cursor-pointer"
                        >
                          {sec}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#121211] text-[#FAFAF8] p-4 border-l-2 border-[#C9A86A]">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#C9A86A] mb-2.5 flex items-center gap-1.5">
                      <Gauge className="w-3.5 h-3.5" />
                      NFRs &amp; Metas de Referência (SLA · Latência · Compliance)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeUseCase.targetNfrs.map((nfr, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.08] text-[#EDEBE4] border border-white/[0.1]"
                        >
                          {nfr}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FAFAF8] border border-black/[0.07] text-[12.5px] text-[#3F3E3A] leading-[1.65]">
                  <strong className="text-[#111110] font-semibold">Porque este Blueprint existe:</strong>{' '}
                  <RichText text={activeUseCase.businessContext} />
                </div>

                {/* Clickable Concept Links */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#8C8A82] mr-1">
                    Conceitos envolvidos
                  </span>
                  {activeUseCase.relatedConceptIds.map((cid) => {
                    const c = knowledgeGraph.getConcept(cid);
                    if (!c) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onSelectConcept(cid)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-black/[0.04] hover:bg-[#111110] text-[#3F3E3A] hover:text-[#FAFAF8] transition-colors cursor-pointer"
                      >
                        {c.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Principles + Verified Real-World Proofs */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-black/[0.08] p-5">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2 mb-3.5">
                    <Compass className="w-3.5 h-3.5 text-[#111110]" />
                    Princípios Basilares de Arquitetura
                  </h3>
                  <ul className="space-y-2.5">
                    {activeUseCase.principles.map((pr, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[12.5px] text-[#2A2926] leading-relaxed"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[#63625C] w-5 h-5 rounded-md bg-[#FAFAF8] border border-black/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <RichText text={pr} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-black/[0.08] p-5">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] flex items-center gap-2 mb-3.5">
                    <Award className="w-3.5 h-3.5 text-[#C9A86A]" />
                    Provas &amp; Exemplos Reais Verificados na Indústria
                  </h3>
                  <div className="space-y-2.5">
                    {activeUseCase.realWorldProofs.map((proof, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#111110]">
                            {proof.reference}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#63625C] border border-black/[0.08] shrink-0">
                            {proof.sector}
                          </span>
                        </div>
                        <div className="text-xs text-[#4A4944] leading-relaxed">
                          <RichText text={proof.outcome} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Architectural Option Selector Tabs */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  {activeUseCase.options.map((opt, idx) => {
                    const isSelected = idx === selectedOptionIdx;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedOptionIdx(idx);
                          setSelectedStepId(null);
                        }}
                        className={`flex-1 min-w-[230px] text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-[0_12px_30px_-12px_rgba(17,17,16,0.35)]'
                            : 'bg-white text-[#111110] border-black/[0.08] hover:border-black/[0.22]'
                        }`}
                      >
                        <div className="text-[13px] font-semibold leading-snug">{opt.name}</div>
                        <div
                          className={`text-[11px] mt-1 ${
                            isSelected ? 'text-[#A8A69E]' : 'text-[#63625C]'
                          }`}
                        >
                          {opt.tagline}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Option Interactive Visual Architecture Flow */}
                <div className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden">
                  {/* Option Metrics Ribbon */}
                  <div className="px-5 py-3.5 bg-[#FAFAF8] border-b border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#3F3E3A]">
                      <span className="font-semibold text-[#111110]">Recomendado para:</span>{' '}
                      {activeOption.recommendedFor}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-black/[0.08] text-[#3F3E3A]">
                        <Clock className="w-3.5 h-3.5 text-[#C9A86A]" />
                        Latência: {activeOption.latency}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-black/[0.08] text-[#3F3E3A]">
                        Custo: {activeOption.costProfile}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-black/[0.08] text-[#3F3E3A]">
                        Complexidade: {activeOption.complexity}
                      </span>
                    </div>
                  </div>

                  {/* Step-by-Step Visual Pipeline with Official Vendor Logos */}
                  <div className="p-5 bg-[#FAFAF8]/70 border-b border-black/[0.07] overflow-x-auto">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-3">
                      Fluxo Passo a Passo com Tecnologias Reais (clica em cada etapa para inspecionar)
                    </div>
                    <div className="flex items-stretch gap-2.5 min-w-max pb-2">
                      {activeOption.steps.map((step, idx) => {
                        const isStepActive = activeStep?.id === step.id;
                        return (
                          <React.Fragment key={step.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedStepId(step.id)}
                              className={`w-56 text-left rounded-xl p-3.5 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                                isStepActive
                                  ? 'bg-white border-[#111110] ring-4 ring-black/[0.07] shadow-md -translate-y-0.5'
                                  : 'bg-white border-black/[0.08] hover:border-black/[0.22]'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2.5">
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                      LAYER_STYLES[step.layer] ?? 'bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {step.order}. {step.layer}
                                  </span>
                                  {step.vendorId && (
                                    <VendorLogo vendorId={step.vendorId} size={26} />
                                  )}
                                </div>

                                <div className="text-xs font-extrabold text-slate-900 leading-snug">
                                  {step.title}
                                </div>
                                <div className="text-[11px] font-mono text-[#7D5B1C] mt-1">
                                  {step.productName}
                                </div>
                              </div>

                              {step.protocolOrMechanism && (
                                <div className="mt-3 pt-2 border-t border-slate-100 text-[10.5px] font-mono text-slate-500 truncate">
                                  {step.protocolOrMechanism}
                                </div>
                              )}
                            </button>

                            {idx < activeOption.steps.length - 1 && (
                              <div className="flex items-center justify-center px-0.5 text-slate-400 shrink-0">
                                <ArrowRight className="w-5 h-5 text-black/25" />
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Step Deep Inspector */}
                  {activeStep && (
                    <div className="p-5 bg-white border-b border-slate-200">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0 flex-1">
                          {activeStep.vendorId && (
                            <VendorLogo vendorId={activeStep.vendorId} size={38} />
                          )}
                          <div>
                            <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C]">
                              Etapa {activeStep.order} · {activeStep.layer} · {activeStep.productName}
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                              {activeStep.title}
                            </h3>
                            <div className="text-xs text-slate-700 leading-relaxed mt-1.5">
                              <RichText text={activeStep.description} />
                            </div>
                            <div className="mt-2.5 text-xs text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-lg px-3 py-2">
                              <strong>Porque esta peça entra aqui?</strong>{' '}
                              <RichText text={activeStep.whyThisComponent} />
                            </div>
                          </div>
                        </div>

                        <div className="md:w-64 shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-3">
                          <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" /> Conceitos Relacionados
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {activeStep.linkedConceptIds.map((cid) => {
                              const c = knowledgeGraph.getConcept(cid);
                              if (!c) return null;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  onClick={() => onSelectConcept(cid)}
                                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white hover:bg-[#121211] text-[#111110] hover:text-[#FAFAF8] border border-black/[0.1] transition-colors cursor-pointer"
                                >
                                  {c.shortName} →
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Pros & Cons Grid */}
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-emerald-50/50 border border-emerald-200/70 p-4">
                      <h4 className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Vantagens desta Opção
                      </h4>
                      <ul className="space-y-1.5">
                        {activeOption.pros.map((p, i) => (
                          <li key={i} className="text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">✓</span>
                            <RichText text={p} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-rose-50/40 border border-rose-200/70 p-4">
                      <h4 className="text-xs font-extrabold text-rose-900 flex items-center gap-1.5 mb-2">
                        <XCircle className="w-4 h-4 text-rose-600" />
                        Trade-offs & Pontos de Atenção
                      </h4>
                      <ul className="space-y-1.5">
                        {activeOption.cons.map((c, i) => (
                          <li key={i} className="text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                            <span className="text-rose-500 font-bold">!</span>
                            <RichText text={c} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Anti-Patterns Warning Box */}
                <div className="rounded-2xl bg-rose-50/50 border border-rose-200/90 p-5">
                  <h3 className="text-sm font-extrabold text-rose-950 flex items-center gap-2 mb-2.5">
                    <AlertOctagon className="w-4 h-4 text-rose-600" />
                    Anti-Padrões a Evitar em Produção (Erros Clássicos)
                  </h3>
                  <ul className="space-y-2">
                    {activeUseCase.antiPatterns.map((ap, i) => (
                      <li key={i} className="text-xs text-rose-950/90 leading-relaxed flex items-start gap-2">
                        <span className="text-rose-600 font-extrabold shrink-0">✕</span>
                        <RichText text={ap} />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Side-by-Side Comparison Matrix */}
                {activeUseCase.options.length > 1 && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
                      <Scale className="w-4 h-4 text-[#C9A86A]" />
                      Matriz Comparativa das Opções deste Blueprint
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500">
                            <th className="py-2 pr-4 font-bold">Opção</th>
                            <th className="py-2 px-3 font-bold">Latência</th>
                            <th className="py-2 px-3 font-bold">Custo</th>
                            <th className="py-2 px-3 font-bold">Complexidade</th>
                            <th className="py-2 pl-3 font-bold">Melhor Cenário</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activeUseCase.options.map((opt, idx) => (
                            <tr
                              key={opt.id}
                              onClick={() => {
                                setSelectedOptionIdx(idx);
                                setSelectedStepId(null);
                              }}
                              className={`border-b border-slate-100 cursor-pointer transition-colors ${
                                idx === selectedOptionIdx
                                  ? 'bg-[#FBF8F1]'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <td className="py-2.5 pr-4 font-bold text-slate-900">
                                {opt.name}
                              </td>
                              <td className="py-2.5 px-3 text-slate-700">{opt.latency}</td>
                              <td className="py-2.5 px-3 text-slate-700">{opt.costProfile}</td>
                              <td className="py-2.5 px-3 text-slate-700">{opt.complexity}</td>
                              <td className="py-2.5 pl-3 text-slate-600">
                                {opt.recommendedFor}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Case 2: Custom User Folder */}
          {activeCustomFolder && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-md bg-[#121211] text-[#C9A86A]">
                Pasta Pessoal de Blueprint
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                {activeCustomFolder.title}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                {activeCustomFolder.description}
              </p>
            </div>
          )}

          {/* Dedicated Ideas, Doubts & Decisions Folder (Per Blueprint!) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="w-4.5 h-4.5 text-amber-500" />
                  Pasta de Ideias, Dúvidas & Decisões ({activeNotes.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Guarda perguntas para equipas técnicas, ADRs rápidos e riscos associados especificamente a este Blueprint.
                </p>
              </div>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 shrink-0">
                Guardado localmente · Pronto para Sync Google Auth
              </span>
            </div>

            <form
              onSubmit={handleAddNote}
              className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Título da ideia, dúvida ou decisão (ex: Confirmar RTO exigido pelo negócio para este serviço)..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-black/[0.1] text-xs text-[#111110] outline-none focus:border-[#111110]/40"
                  required
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  {(['Ideia', 'Dúvida', 'Decisão', 'Risco'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setNoteKind(k)}
                      className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                        noteKind === k
                          ? NOTE_KIND_META[k].bg
                          : 'bg-white text-slate-500 border-slate-200 hover:text-slate-800'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  rows={2}
                  placeholder="Detalha a questão, opções técnicas a validar ou próximos passos..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-black/[0.1] text-xs text-[#111110] outline-none focus:border-[#111110]/40 resize-none"
                  required
                />
                <button
                  type="submit"
                  className="sm:self-end inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Guardar na Pasta
                </button>
              </div>
            </form>

            {activeNotes.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400">
                Ainda não tens notas nesta pasta. Regista acima a tua primeira ideia, dúvida ou decisão!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeNotes.map((note) => {
                  const meta = NOTE_KIND_META[note.kind];
                  const Icon = meta.icon;
                  return (
                    <div
                      key={note.id}
                      className="rounded-xl border border-slate-200 p-3.5 bg-white flex flex-col justify-between gap-2 hover:border-slate-300 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-md border ${meta.bg}`}
                          >
                            <Icon className="w-3 h-3" />
                            {note.kind}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(note.id)}
                            className="p-1 rounded-md text-slate-300 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Remover nota"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4 className="text-xs font-extrabold text-slate-900">
                          {note.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">
                          {note.content}
                        </p>
                      </div>
                      <div className="text-[10px] text-slate-400 pt-1.5 border-t border-slate-100">
                        Guardado em {new Date(note.createdAt).toLocaleDateString('pt-PT')}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Interactive Blueprint Decision Wizard Modal */}
      <BlueprintDecisionWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSelectBlueprint={(id) => handleSelectUseCase(id)}
      />
    </div>
  );
};
