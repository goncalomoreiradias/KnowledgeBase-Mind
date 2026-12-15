import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FolderOpen,
  FolderPlus,
  HelpCircle,
  Lightbulb,
  Plus,
  Scale,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import { knowledgeGraph, USE_CASES } from '../../data';
import { NotesRepository } from '../../engine/notesRepository';
import type {
  CustomUseCaseFolder,
  UseCase,
  UserIdeaNote,
} from '../../types/schema';
import { VendorLogo } from '../icons/VendorLogo';
import { RichText } from '../common/RichText';

const LAYER_STYLES: Record<string, string> = {
  Origem: 'bg-slate-100 text-slate-700 border-slate-300',
  'Ingestão / Rede': 'bg-cyan-50 text-cyan-800 border-cyan-200',
  Segurança: 'bg-rose-50 text-rose-800 border-rose-200',
  Processamento: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Armazenamento: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Consumo / Governação': 'bg-amber-50 text-amber-800 border-amber-200',
};

const NOTE_KIND_META: Record<
  UserIdeaNote['kind'],
  { bg: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Ideia: { bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: Lightbulb },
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
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);

  // New note form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteKind, setNoteKind] = useState<UserIdeaNote['kind']>('Ideia');

  // New custom folder form state
  const [showNewFolderForm, setShowNewFolderForm] = useState(false);
  const [newFolderTitle, setNewFolderTitle] = useState('');
  const [newFolderDesc, setNewFolderDesc] = useState('');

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

  // Group built-in use cases by folder
  const groupedUseCases = useMemo(() => {
    const map = new Map<string, UseCase[]>();
    for (const uc of USE_CASES) {
      if (!map.has(uc.folder)) map.set(uc.folder, []);
      map.get(uc.folder)!.push(uc);
    }
    return Array.from(map.entries());
  }, []);

  return (
    <div className="flex-1 flex h-full min-h-0 bg-[#F8FAFC] overflow-hidden">
      {/* Left Sidebar: Folders & Use Cases */}
      <aside className="w-72 xl:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              Casos de Uso & Soluções
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Arquiteturas reais com logos de vendors + pasta de ideias
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNewFolderForm((v) => !v)}
            className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 transition-colors cursor-pointer"
            title="Criar nova pasta de Caso de Uso pessoal"
          >
            <FolderPlus className="w-4 h-4" />
          </button>
        </div>

        {/* Optional create new custom folder inline form */}
        {showNewFolderForm && (
          <form
            onSubmit={handleCreateCustomFolder}
            className="p-3 bg-indigo-50/70 border-b border-indigo-200 space-y-2"
          >
            <div className="text-[11px] font-bold text-indigo-900">
              Nova Pasta de Caso de Uso / Ideias
            </div>
            <input
              type="text"
              value={newFolderTitle}
              onChange={(e) => setNewFolderTitle(e.target.value)}
              placeholder="Ex: Open Banking PSD2 na Cloud"
              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs outline-none focus:border-indigo-500"
              required
            />
            <input
              type="text"
              value={newFolderDesc}
              onChange={(e) => setNewFolderDesc(e.target.value)}
              placeholder="Objetivo / contexto breve..."
              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs outline-none focus:border-indigo-500"
            />
            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowNewFolderForm(false)}
                className="text-[11px] font-semibold text-slate-500 px-2 py-1 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="text-[11px] font-semibold bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 cursor-pointer"
              >
                Criar Pasta
              </button>
            </div>
          </form>
        )}

        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {groupedUseCases.map(([folderName, list]) => (
            <div key={folderName}>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1.5 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-slate-400" />
                {folderName}
              </div>
              <div className="space-y-1">
                {list.map((uc) => {
                  const isActive = uc.id === activeUseCaseId;
                  const noteCount = notes.filter((n) => n.useCaseId === uc.id).length;
                  return (
                    <button
                      key={uc.id}
                      type="button"
                      onClick={() => handleSelectUseCase(uc.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50/90 border-indigo-300 shadow-xs'
                          : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold leading-snug ${
                            isActive ? 'text-indigo-900' : 'text-slate-800'
                          }`}
                        >
                          {uc.shortTitle}
                        </span>
                        {noteCount > 0 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                            {noteCount}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {uc.options.length} opções arquiteturais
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
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-indigo-500 px-2 mb-1.5 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" />
                As Minhas Pastas ({customFolders.length})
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
                          ? 'bg-indigo-50/90 border-indigo-300'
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
      <main className="flex-1 overflow-y-auto p-5 sm:p-7 min-w-0">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Case 1: Built-in Architectural Use Case */}
          {activeUseCase && activeOption && (
            <>
              {/* Title & Business Context */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                    {activeUseCase.folder}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {activeUseCase.options.length} Opções Comparáveis
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                  {activeUseCase.title}
                </h1>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {activeUseCase.summary}
                </p>

                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Contexto de Negócio & Arquitetura:</strong>{' '}
                  {activeUseCase.businessContext}
                </div>

                {/* Clickable Concept Links */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-400 mr-1">
                    Conceitos-base envolvidos:
                  </span>
                  {activeUseCase.relatedConceptIds.map((cid) => {
                    const c = knowledgeGraph.getConcept(cid);
                    if (!c) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onSelectConcept(cid)}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-800 transition-colors cursor-pointer"
                      >
                        {c.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Option Selector Tabs */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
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
                        className={`flex-1 min-w-[230px] text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        <div className="text-xs font-extrabold leading-snug">
                          {opt.name}
                        </div>
                        <div
                          className={`text-[11px] mt-1 ${
                            isSelected ? 'text-indigo-100' : 'text-slate-500'
                          }`}
                        >
                          {opt.tagline}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Option Interactive Visual Architecture Flow */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  {/* Option Metrics Ribbon */}
                  <div className="px-5 py-3.5 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-700">
                      <span className="font-bold text-slate-900">Recomendado para:</span>{' '}
                      {activeOption.recommendedFor}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-cyan-600" />
                        Latência: {activeOption.latency}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
                        Custo: {activeOption.costProfile}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700">
                        Complexidade: {activeOption.complexity}
                      </span>
                    </div>
                  </div>

                  {/* Step-by-Step Visual Pipeline with Official Vendor Logos */}
                  <div className="p-5 bg-[#F8FAFC] border-b border-slate-200 overflow-x-auto">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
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
                              className={`w-56 text-left rounded-xl p-3.5 border transition-all flex flex-col justify-between cursor-pointer ${
                                isStepActive
                                  ? 'bg-white border-indigo-500 ring-4 ring-indigo-500/15 shadow-md -translate-y-0.5'
                                  : 'bg-white border-slate-200 hover:border-indigo-300 shadow-xs'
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
                                <div className="text-[11px] font-semibold text-indigo-700 mt-1">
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
                                <ArrowRight className="w-5 h-5 text-indigo-400" />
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
                            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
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

                        {/* Jump to Underlying Vendor-Agnostic Concepts */}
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
                                  className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 transition-colors cursor-pointer"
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
                            <span>{p}</span>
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
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Side-by-Side Comparison Matrix across all options */}
                {activeUseCase.options.length > 1 && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
                      <Scale className="w-4 h-4 text-indigo-600" />
                      Matriz Comparativa Rápida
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
                                  ? 'bg-indigo-50/60'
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
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                Pasta Pessoal de Caso de Uso
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                {activeCustomFolder.title}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                {activeCustomFolder.description}
              </p>
            </div>
          )}

          {/* Dedicated Ideas, Doubts & Decisions Folder (Per Use Case!) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="w-4.5 h-4.5 text-amber-500" />
                  Pasta de Ideias, Dúvidas & Decisões ({activeNotes.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Guarda perguntas para equipas técnicas, ideias de solução e riscos especificamente organizados neste Caso de Uso.
                </p>
              </div>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 shrink-0">
                Guardado localmente · Pronto para Sync Google Auth
              </span>
            </div>

            {/* Add Note Form */}
            <form
              onSubmit={handleAddNote}
              className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Título da ideia, dúvida ou decisão (ex: Validar se já temos Qlik Replicate licenciado)..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 outline-none focus:border-indigo-500"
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
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 outline-none focus:border-indigo-500 resize-none"
                  required
                />
                <button
                  type="submit"
                  className="sm:self-end inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Guardar na Pasta
                </button>
              </div>
            </form>

            {/* Existing Notes List */}
            {activeNotes.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400">
                Ainda não tens notas nesta pasta. Regista acima a tua primeira ideia ou dúvida!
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
    </div>
  );
};
