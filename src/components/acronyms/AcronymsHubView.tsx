import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  GitFork,
  Search,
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
    <div className="flex-1 flex flex-col h-full min-w-0 bg-[#FAFAF8] overflow-hidden">
      {/* Editorial Header & Filters */}
      <div className="bg-white/95 backdrop-blur-md border-b border-black/[0.08] px-4 sm:px-8 py-3.5 sm:py-5 space-y-3 sm:space-y-4 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4">
          <div>
            <div className="text-[10px] sm:text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
              Índice Técnico · {ACRONYMS.length} Entradas
            </div>
            <h1 className="font-editorial text-xl sm:text-[30px] font-normal text-[#111110] leading-tight mt-0.5">
              Descodificador de Siglas &amp; Acrónimos
            </h1>
            <p className="hidden sm:block text-xs text-[#63625C] mt-1">
              Referência rápida para Solution Architects: cada sigla explicada sem rodeios e ligada
              ao mapa visual.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSaSubmap}
            className="hidden sm:inline-flex group items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <span>Abrir Mapa: Kit Solution Architect</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C9A86A] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 text-[#8C8A82] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Procura qualquer sigla ou serviço Cloud (ex: "GKE", "AKS", "EKS", "S3", "RTO", "CDP", "DORA")...'
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#FAFAF8] border border-black/[0.1] focus:bg-white focus:border-[#111110]/40 text-sm text-[#111110] placeholder:text-[#9A9890] outline-none transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#8C8A82] hover:text-[#111110] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111110] text-[#FAFAF8] border-[#111110]'
                    : 'bg-white hover:bg-black/[0.03] text-[#63625C] hover:text-[#111110] border-black/[0.08]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* A-Z Quick Jump */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setLetterFilter('Todas')}
            className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded-md transition-colors shrink-0 cursor-pointer ${
              letterFilter === 'Todas'
                ? 'bg-[#111110] text-[#FAFAF8]'
                : 'bg-black/[0.04] text-[#63625C] hover:text-[#111110]'
            }`}
          >
            A–Z
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setLetterFilter((prev) => (prev === letter ? 'Todas' : letter))}
              className={`w-7 h-7 text-[11px] font-mono font-medium rounded-md transition-colors shrink-0 cursor-pointer ${
                letterFilter === letter
                  ? 'bg-[#111110] text-[#C9A86A]'
                  : 'bg-transparent text-[#63625C] hover:bg-black/[0.05] hover:text-[#111110] border border-black/[0.07]'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Acronyms Grid */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8C8A82] mb-4">
            A mostrar <strong className="text-[#111110]">{filtered.length}</strong> de{' '}
            {ACRONYMS.length} siglas
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-black/[0.08]">
              <p className="text-sm font-medium text-[#111110]">
                Nenhuma sigla encontrada para "{query}"
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('Todas');
                  setLetterFilter('Todas');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((item) => {
                const linkedConcept = item.conceptId
                  ? knowledgeGraph.getConcept(item.conceptId)
                  : undefined;

                return (
                  <div
                    key={item.acronym}
                    className="rounded-2xl bg-white border border-black/[0.08] hover:border-black/[0.2] hover:shadow-[0_10px_28px_-12px_rgba(17,17,16,0.12)] transition-all duration-200 p-5 flex flex-col justify-between gap-3.5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className="font-mono text-[13px] font-semibold px-2.5 py-1 rounded-lg bg-[#121211] text-[#FAFAF8] tracking-tight">
                          {item.acronym}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#8C8A82] text-right">
                          {item.category}
                        </span>
                      </div>

                      <div className="text-[13.5px] font-semibold text-[#111110] leading-snug">
                        {item.meaningPt}
                      </div>
                      <div className="text-[11px] font-mono text-[#8C8A82] mt-0.5">
                        {item.fullNameEn}
                      </div>

                      <div className="text-[12.5px] text-[#4A4944] leading-[1.6] mt-2.5">
                        <RichText text={item.explanation} />
                      </div>
                    </div>

                    {linkedConcept && (
                      <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectConcept(linkedConcept.id)}
                          className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#111110] hover:underline cursor-pointer truncate"
                        >
                          <Compass className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                          <span className="truncate">{linkedConcept.shortName}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onExploreMindMap(linkedConcept.id)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded-md bg-[#FAFAF8] hover:bg-[#111110] hover:text-[#FAFAF8] border border-black/[0.08] text-[#63625C] transition-colors cursor-pointer shrink-0"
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
