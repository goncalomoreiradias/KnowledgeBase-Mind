import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Eye,
  Flame,
  Search,
  Thermometer,
  Utensils,
  X,
} from 'lucide-react';
import { CULINARY_TECHNIQUES } from '../../data/culinaryTechniques';
import { normalizeText } from '../../engine/graphEngine';
import type { TechniqueCategory } from '../../types/culinary';
import { RichText } from '../common/RichText';

const CATEGORIES: (TechniqueCategory | 'Todas')[] = [
  'Todas',
  'Calor Seco & Brasa',
  'Calor Húmido & Baixa Temp.',
  'Emulsões & Molhos',
  'Preparação & Cura',
  'Pastelaria & Massa',
];

interface CulinaryTechniquesViewProps {
  initialTechniqueId?: string | null;
}

export const CulinaryTechniquesView: React.FC<CulinaryTechniquesViewProps> = ({
  initialTechniqueId,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<TechniqueCategory | 'Todas'>('Todas');
  const [activeId, setActiveId] = useState<string>(
    initialTechniqueId && CULINARY_TECHNIQUES.some((t) => t.id === initialTechniqueId)
      ? initialTechniqueId
      : CULINARY_TECHNIQUES[0].id
  );

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return CULINARY_TECHNIQUES.filter((t) => {
      if (category !== 'Todas' && t.category !== category) return false;
      if (!q) return true;
      return normalizeText(
        `${t.name} ${t.originTerm} ${t.oneLiner} ${t.scienceWhy} ${t.signatureExamples.join(' ')}`
      ).includes(q);
    });
  }, [query, category]);

  const activeTech =
    CULINARY_TECHNIQUES.find((t) => t.id === activeId) ?? filtered[0] ?? CULINARY_TECHNIQUES[0];

  return (
    <div className="flex-1 overflow-y-auto bg-[#FAFAF8]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-7">
        {/* Header + Search + Category Filter */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-black/[0.08]">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#B84A2E]">
                Métodos, Ciência &amp; Precisão · {CULINARY_TECHNIQUES.length} Técnicas
              </div>
              <h1 className="font-editorial text-3xl sm:text-[38px] font-normal text-[#1A1512] leading-tight mt-0.5">
                Como pensam e cozinham os grandes chefs
              </h1>
              <p className="text-xs sm:text-[13.5px] text-[#5C544D] mt-1 max-w-2xl">
                Aprende o <strong>porquê científico</strong> e as pistas sensoriais (som, cor e
                cheiro) por trás da Reação de Maillard, Manteiga Noisette, Reverse Sear, Emulsões e
                Fumagem.
              </p>
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#8C8A82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Procurar técnica (ex: Maillard, Reverse Sear)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-black/[0.1] focus:border-[#B84A2E]/50 text-xs text-[#1A1512] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8A82] hover:text-[#1A1512] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[#1A1512] text-[#FAFAF8] border-[#1A1512]'
                    : 'bg-white hover:bg-[#FAF6F0] text-[#5C544D] border-black/[0.08]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Split Showcase: Technique Index + Deep Editorial Method Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-4 space-y-2">
            {filtered.map((t) => {
              const isSelected = t.id === activeTech.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveId(t.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[#1A1512] text-[#FAFAF8] border-[#1A1512] shadow-[0_14px_32px_-14px_rgba(26,21,18,0.45)]'
                      : 'bg-white hover:bg-[#FAF6F0] text-[#1A1512] border-black/[0.08]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: t.colorHex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[9.5px] font-mono uppercase tracking-[0.12em] ${
                          isSelected ? 'text-[#D4A843]' : 'text-[#8C8178]'
                        }`}
                      >
                        {t.difficulty}
                      </span>
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected ? 'text-[#A8A098]' : 'text-[#8C8178]'
                        }`}
                      >
                        {t.timeRange}
                      </span>
                    </div>
                    <div className="text-[13.5px] font-semibold leading-snug mt-0.5">
                      {t.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Full Method Masterclass Card */}
          {activeTech && (
            <div className="lg:col-span-8 rounded-3xl bg-white border border-black/[0.09] shadow-[0_12px_40px_-18px_rgba(26,21,18,0.12)] overflow-hidden">
              <div className="h-2 w-full" style={{ backgroundColor: activeTech.colorHex }} />

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em]">
                    <span style={{ color: activeTech.colorHex }} className="font-semibold">
                      {activeTech.category}
                    </span>
                    <span className="text-black/20">·</span>
                    <span className="text-[#8C8178]">{activeTech.originTerm}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-[34px] font-normal text-[#1A1512] leading-tight mt-1">
                    {activeTech.name}
                  </h2>
                  <p className="text-[14px] text-[#4A423C] mt-2 leading-[1.65]">
                    {activeTech.oneLiner}
                  </p>
                </div>

                {/* Precision Kitchen Spec Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178]">
                      <Thermometer className="w-3.5 h-3.5 text-[#B84A2E]" />
                      Temperatura
                    </div>
                    <div className="text-xs font-semibold text-[#1A1512] mt-1">
                      {activeTech.tempRange}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178]">
                      <Clock className="w-3.5 h-3.5 text-[#C68B2C]" />
                      Duração Típica
                    </div>
                    <div className="text-xs font-semibold text-[#1A1512] mt-1">
                      {activeTech.timeRange}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178]">
                      <Utensils className="w-3.5 h-3.5 text-[#2D6A4F]" />
                      Instrumentos
                    </div>
                    <div className="text-xs font-medium text-[#1A1512] mt-1">
                      {activeTech.equipment.slice(0, 2).join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Science Why Box */}
                <div className="rounded-2xl bg-[#1A1512] text-[#FAFAF8] p-5 border-l-2 border-[#D4A843] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4A843]">
                    <Flame className="w-3.5 h-3.5" />
                    A Ciência · Porque Resulta
                  </div>
                  <div className="text-[13px] text-[#EFECE6] leading-[1.65]">
                    <RichText text={activeTech.scienceWhy} />
                  </div>
                </div>

                {/* Step-by-Step Execution */}
                <div className="space-y-3">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                    Execução Passo a Passo
                  </div>
                  <ol className="space-y-2.5">
                    {activeTech.steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[13px] text-[#2E2723] leading-relaxed"
                      >
                        <span
                          className="w-6 h-6 rounded-lg font-mono text-[11px] font-semibold text-white flex items-center justify-center shrink-0 mt-0.5"
                          style={{ backgroundColor: activeTech.colorHex }}
                        >
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Sensory Cue + Common Mistakes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FBF6EC] border border-[#D4A843]/40 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#8A5F16] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      Pista Sensorial (Como saber o ponto)
                    </div>
                    <p className="text-xs text-[#4A3510] leading-relaxed">
                      {activeTech.sensoryCue}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FDF2F0] border border-[#B84A2E]/25 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#9A2E1E] font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Erros Clássicos a Evitar
                    </div>
                    <ul className="space-y-1">
                      {activeTech.commonMistakes.map((m, idx) => (
                        <li key={idx} className="text-xs text-[#592118] leading-relaxed">
                          · {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Where it shines */}
                <div className="pt-3 border-t border-black/[0.07] flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                    Pratos onde brilha
                  </span>
                  {activeTech.signatureExamples.map((ex) => (
                    <span
                      key={ex}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-black/[0.08] text-[#1A1512]"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
