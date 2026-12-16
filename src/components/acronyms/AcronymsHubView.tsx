import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookA,
  Compass,
  GitFork,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ACRONYMS, knowledgeGraph } from '../../data';
import type { AcronymCategory } from '../../data/acronyms';
import { normalizeText } from '../../engine/graphEngine';
import { RichText } from '../common/RichText';

const CATEGORIES: (AcronymCategory | 'Todas')[] = [
  'Todas',
  'Serviços Cloud (AWS/GCP/Azure)',
  'Arquitetura & SA',
  'Cloud & Infra',
  'Redes & Protocolos',
  'Segurança & Identidade',
  'Dados, BD & BI',
  'IA & Modelos',
  'Negócio & Apps',
  'Regulação & Banca',
];

const CATEGORY_COLORS: Record<AcronymCategory, string> = {
  'Serviços Cloud (AWS/GCP/Azure)': 'bg-sky-50 text-sky-800 border-sky-200',
  'Arquitetura & SA': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Cloud & Infra': 'bg-violet-50 text-violet-700 border-violet-200',
  'Redes & Protocolos': 'bg-cyan-50 text-cyan-800 border-cyan-200',
  'Segurança & Identidade': 'bg-rose-50 text-rose-700 border-rose-200',
  'Dados, BD & BI': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'IA & Modelos': 'bg-purple-50 text-purple-700 border-purple-200',
  'Negócio & Apps': 'bg-pink-50 text-pink-700 border-pink-200',
  'Regulação & Banca': 'bg-amber-50 text-amber-800 border-amber-200',
};

interface AcronymsHubViewProps {
  onSelectConcept: (conceptId: string) => void;
  onExploreMindMap: (conceptId: string) => void;
  onOpenSaSubmap: () => void;
}

export const AcronymsHubView: React.FC<AcronymsHubViewProps> = ({
  onSelectConcept,
  onExploreMindMap,
  onOpenSaSubmap,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AcronymCategory | 'Todas'>('Todas');
  const [letterFilter, setLetterFilter] = useState<string>('Todas');

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const item of ACRONYMS) {
      const ch = item.acronym.charAt(0).toUpperCase();
      if (/[A-Z]/.test(ch)) set.add(ch);
    }
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return ACRONYMS.filter((item) => {
      if (category !== 'Todas' && item.category !== category) return false;
      if (letterFilter !== 'Todas' && item.acronym.charAt(0).toUpperCase() !== letterFilter) {
        return false;
      }
      if (!q) return true;
      const blob = normalizeText(
        `${item.acronym} ${item.fullNameEn} ${item.meaningPt} ${item.explanation} ${item.category}`
      );
      return blob.includes(q);
    }).sort((a, b) => a.acronym.localeCompare(b.acronym));
  }, [query, category, letterFilter]);

  return (
    <div className="flex-1 flex flex-col h-full min-w-0 bg-[#F8FAFC] overflow-hidden">
      {/* Header & Filters */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 space-y-3 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <BookA className="w-5 h-5 text-indigo-600" />
              Descodificador de Siglas & Acrónimos de IT
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {ACRONYMS.length} siglas
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Referência rápida para Solution Architects: cada sigla explicada sem rodeios e ligada diretamente ao mapa visual.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSaSubmap}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Abrir Mapa Visual: Kit Solution Architect
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Procura qualquer sigla ou serviço Cloud (ex: "GKE", "AKS", "EKS", "S3", "EC2", "RTO", "CDP", "dbt", "DORA")...'
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors shrink-0 cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* A-Z Quick Jump */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setLetterFilter('Todas')}
            className={`text-[11px] font-bold px-2 py-1 rounded-lg transition-colors shrink-0 cursor-pointer ${
              letterFilter === 'Todas'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            A–Z
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setLetterFilter((prev) => (prev === letter ? 'Todas' : letter))}
              className={`w-7 h-7 text-[11px] font-bold rounded-lg transition-colors shrink-0 cursor-pointer ${
                letterFilter === letter
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200/80'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Acronyms Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-semibold text-slate-500 mb-3">
            A mostrar <strong className="text-slate-900">{filtered.length}</strong> de {ACRONYMS.length} siglas
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
              <p className="text-sm font-bold text-slate-700">
                Nenhuma sigla encontrada para "{query}"
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('Todas');
                  setLetterFilter('Todas');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {filtered.map((item) => {
                const linkedConcept = item.conceptId
                  ? knowledgeGraph.getConcept(item.conceptId)
                  : undefined;

                return (
                  <div
                    key={item.acronym}
                    className="rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-slate-900 text-white tracking-tight">
                          {item.acronym}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 ${
                            CATEGORY_COLORS[item.category]
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>

                      <div className="text-xs font-extrabold text-slate-900 leading-snug">
                        {item.meaningPt}
                      </div>
                      <div className="text-[11px] font-medium text-slate-400 mt-0.5">
                        {item.fullNameEn}
                      </div>

                      <div className="text-xs text-slate-600 leading-relaxed mt-2">
                        <RichText text={item.explanation} />
                      </div>
                    </div>

                    {linkedConcept && (
                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectConcept(linkedConcept.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                        >
                          <Compass className="w-3.5 h-3.5" />
                          Ver conceito: {linkedConcept.shortName}
                        </button>
                        <button
                          type="button"
                          onClick={() => onExploreMindMap(linkedConcept.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 cursor-pointer"
                          title="Abrir no Mind-Map relacional"
                        >
                          <GitFork className="w-3 h-3" />
                          Mind-Map
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
