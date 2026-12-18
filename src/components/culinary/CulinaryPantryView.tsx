import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChefHat,
  Flame,
  Heart,
  Search,
  Thermometer,
  X,
} from 'lucide-react';
import {
  ALL_CULINARY_INGREDIENTS,
  CULINARY_INGREDIENT_MAP,
  CULINARY_SEARCH_INDEX,
  FLAGSHIP_CULINARY_COUNT,
} from '../../data/culinaryCatalog';
import { CULINARY_TECHNIQUES } from '../../data/culinaryTechniques';
import { normalizeText } from '../../engine/graphEngine';
import { useCulinaryState } from '../../hooks/useCulinaryState';
import { useMobileEdgeSwipeBack } from '../../hooks/useMobileEdgeSwipeBack';
import type { CulinaryIngredient, IngredientCategory } from '../../types/culinary';

const CATEGORIES: (IngredientCategory | 'Todos')[] = [
  'Todos',
  'Carnes & Mar',
  'Gorduras & Lácteos',
  'Vegetais & Fungos',
  'Frutas & Frutos Secos',
  'Ervas & Especiarias',
  'Cereais, Farinhas & Grãos',
  'Fermentados & Umami',
  'Ácidos & Citrinos',
  'Vinhos & Destilados',
  'Doces & Pastelaria',
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAGE_SIZE = 48;

const FLAVOR_AXES: {
  key: keyof CulinaryIngredient['flavorProfile'];
  label: string;
  color: string;
}[] = [
  { key: 'umami', label: 'Umami', color: '#8C4A27' },
  { key: 'acidity', label: 'Acidez', color: '#D4A817' },
  { key: 'sweetness', label: 'Doçura', color: '#C47A1C' },
  { key: 'richness', label: 'Gordura / Riqueza', color: '#B67B42' },
  { key: 'heat', label: 'Picante', color: '#B92B1E' },
  { key: 'aroma', label: 'Aroma', color: '#2D6A4F' },
];

type ScopeMode = 'all' | 'flagship' | 'favorites';

interface CulinaryPantryViewProps {
  onOpenTechnique: (techniqueId: string) => void;
}

export const CulinaryPantryView: React.FC<CulinaryPantryViewProps> = ({
  onOpenTechnique,
}) => {
  const { state, toggleFavoriteIngredient } = useCulinaryState();
  const [scope, setScope] = useState<ScopeMode>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<IngredientCategory | 'Todos'>('Todos');
  const [subCategory, setSubCategory] = useState<string>('Todas');
  const [letter, setLetter] = useState<string>('Todas');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useMobileEdgeSwipeBack(() => setSelectedId(null), Boolean(selectedId));

  const favSet = useMemo(
    () => new Set(state.favoriteIngredientIds),
    [state.favoriteIngredientIds]
  );

  // Compute subcategories available for the currently chosen category
  const availableSubCategories = useMemo(() => {
    if (category === 'Todos') return [];
    const set = new Set<string>();
    for (const ing of ALL_CULINARY_INGREDIENTS) {
      if (ing.category === category && ing.subCategory) {
        set.add(ing.subCategory);
      }
    }
    return Array.from(set);
  }, [category]);

  // Fast <3ms filtering using pre-normalized search index
  const filtered = useMemo(() => {
    const q = normalizeText(query);
    const out: CulinaryIngredient[] = [];

    for (let i = 0; i < ALL_CULINARY_INGREDIENTS.length; i++) {
      const ing = ALL_CULINARY_INGREDIENTS[i];
      if (scope === 'flagship' && !ing.isFlagship) continue;
      if (scope === 'favorites' && !favSet.has(ing.id)) continue;
      if (category !== 'Todos' && ing.category !== category) continue;
      if (subCategory !== 'Todas' && ing.subCategory !== subCategory) continue;

      const idx = CULINARY_SEARCH_INDEX[i];
      if (letter !== 'Todas' && idx.firstLetter !== letter) continue;
      if (q && !idx.blob.includes(q)) continue;

      out.push(ing);
    }
    return out;
  }, [scope, query, category, subCategory, letter, favSet]);

  const displayed = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  const selected = selectedId ? CULINARY_INGREDIENT_MAP.get(selectedId) ?? null : null;

  const handleSelectCategory = (cat: IngredientCategory | 'Todos') => {
    setCategory(cat);
    setSubCategory('Todas');
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setQuery('');
    setCategory('Todos');
    setSubCategory('Todas');
    setLetter('Todas');
    setScope('all');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="flex-1 flex h-full min-h-0 bg-[#FAFAF8] overflow-hidden relative">
      {/* Main Visual Pantry Column */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Editorial Header */}
        <div className="bg-white/95 backdrop-blur-md border-b border-black/[0.07] px-4 sm:px-7 py-3.5 space-y-2.5 shrink-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#9A6B2F]">
                Enciclopédia Mundial de Sabores · {ALL_CULINARY_INGREDIENTS.length.toLocaleString('pt-PT')} Ingredientes
              </div>
              <h1 className="font-editorial text-2xl sm:text-[29px] font-normal text-[#1A1512] leading-tight mt-0.5">
                A Despensa do Chef
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Scope Switcher */}
              <div className="inline-flex items-center p-0.5 rounded-xl bg-[#F4F2EC] border border-black/[0.07]">
                {(
                  [
                    {
                      id: 'all' as ScopeMode,
                      label: `Todos (${ALL_CULINARY_INGREDIENTS.length.toLocaleString('pt-PT')})`,
                    },
                    { id: 'flagship' as ScopeMode, label: `Chef (${FLAGSHIP_CULINARY_COUNT})` },
                    { id: 'favorites' as ScopeMode, label: `Favoritos (${favSet.size})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setScope(tab.id);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      scope === tab.id
                        ? 'bg-[#1A1512] text-[#FAFAF8] shadow-xs'
                        : 'text-[#5C544D] hover:text-[#1A1512]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Instant Search Input */}
              <div className="relative flex-1 sm:flex-none sm:w-64">
                <Search className="w-4 h-4 text-[#8C8A82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Procurar em 2.000+ ingredientes..."
                  className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-[#FAFAF8] border border-black/[0.1] focus:bg-white focus:border-[#B84A2E]/50 text-xs text-[#1A1512] placeholder:text-[#9A9890] outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8A82] hover:text-[#1A1512] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Top-Level Category Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`text-[11.5px] font-medium px-2.5 py-1 rounded-lg border transition-all shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1A1512] text-[#FAFAF8] border-[#1A1512]'
                      : 'bg-white hover:bg-[#FAF6F0] text-[#5C544D] hover:text-[#1A1512] border-black/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Dynamic Sub-Category Drill-Down (when a category is selected) */}
          {availableSubCategories.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178] shrink-0 mr-1">
                Família:
              </span>
              <button
                type="button"
                onClick={() => {
                  setSubCategory('Todas');
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 cursor-pointer transition-all ${
                  subCategory === 'Todas'
                    ? 'bg-[#B84A2E] text-white border-[#B84A2E]'
                    : 'bg-[#FAFAF8] text-[#5C544D] border-black/[0.08] hover:border-black/20'
                }`}
              >
                Todas
              </button>
              {availableSubCategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setSubCategory(sub);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 cursor-pointer transition-all ${
                    subCategory === sub
                      ? 'bg-[#B84A2E] text-white border-[#B84A2E]'
                      : 'bg-[#FAFAF8] text-[#5C544D] border-black/[0.08] hover:border-black/20'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* Compact A-Z Quick Jump Strip + Result Count */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  setLetter('Todas');
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded cursor-pointer shrink-0 transition-colors ${
                  letter === 'Todas'
                    ? 'bg-[#1A1512] text-[#FAFAF8]'
                    : 'text-[#7A726B] hover:bg-black/[0.05]'
                }`}
              >
                A–Z
              </button>
              {ALPHABET.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setLetter(letter === l ? 'Todas' : l);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`w-5 h-5 text-[10px] font-mono rounded flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
                    letter === l
                      ? 'bg-[#B84A2E] text-white font-semibold'
                      : 'text-[#7A726B] hover:bg-black/[0.05] hover:text-[#1A1512]'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <span className="text-[10.5px] font-mono text-[#7A726B] shrink-0 tabular-nums">
              {filtered.length.toLocaleString('pt-PT')} resultados
            </span>
          </div>
        </div>

        {/* Vibrant Color-Coded Ingredient Cards Grid (Windowed Pagination for 60fps!) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filtered.length === 0 ? (
            <div className="max-w-md mx-auto text-center py-16 space-y-3">
              <div className="font-editorial text-2xl text-[#1A1512]">
                Nenhum ingrediente encontrado
              </div>
              <p className="text-xs text-[#6E645C]">
                Tenta limpar os filtros ou procurar por outro termo (ex: robalo, queijo, miso, picanha, trufa).
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-full bg-[#1A1512] text-[#FAFAF8] text-xs font-medium cursor-pointer"
              >
                Repor todos os filtros
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {displayed.map((ing) => {
                  const isSelected = selected?.id === ing.id;
                  const isFav = favSet.has(ing.id);

                  const topFlavors = [...FLAVOR_AXES]
                    .sort((a, b) => ing.flavorProfile[b.key] - ing.flavorProfile[a.key])
                    .slice(0, 2)
                    .filter((ax) => ing.flavorProfile[ax.key] >= 3);

                  return (
                    <div
                      key={ing.id}
                      onClick={() => setSelectedId(ing.id)}
                      className={`group rounded-2xl bg-white border transition-all duration-200 overflow-hidden cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#1A1512] ring-3 ring-[#1A1512]/10 shadow-[0_12px_28px_-12px_rgba(26,21,18,0.22)]'
                          : 'border-black/[0.08] hover:border-black/[0.22] hover:shadow-[0_10px_24px_-12px_rgba(26,21,18,0.14)]'
                      }`}
                    >
                      {/* Signature Natural Color Swatch Header */}
                      <div
                        className="h-2.5 w-full transition-all"
                        style={{ backgroundColor: ing.colorHex }}
                      />

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className="w-8 h-8 rounded-xl shrink-0 border shadow-inner flex items-center justify-center"
                                style={{
                                  backgroundColor: ing.colorHex,
                                  borderColor: 'rgba(26,21,18,0.12)',
                                }}
                              >
                                <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[9.5px] font-mono uppercase tracking-[0.11em] text-[#8C8178] truncate">
                                  <span className="truncate">{ing.subCategory ?? ing.category}</span>
                                  {ing.isFlagship && (
                                    <span
                                      title="Seleção de Chef"
                                      className="inline-flex items-center text-[#9A6B2F] shrink-0"
                                    >
                                      <Award className="w-3 h-3" />
                                    </span>
                                  )}
                                </div>
                                <h3 className="text-[13.5px] font-semibold text-[#1A1512] leading-snug truncate">
                                  {ing.name}
                                </h3>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavoriteIngredient(ing.id);
                              }}
                              className="p-1 rounded-lg hover:bg-black/[0.04] cursor-pointer shrink-0"
                              title="Favorito"
                            >
                              <Heart
                                className={`w-3.5 h-3.5 transition-colors ${
                                  isFav ? 'fill-[#B84A2E] text-[#B84A2E]' : 'text-black/25'
                                }`}
                              />
                            </button>
                          </div>

                          <p className="text-[11.5px] text-[#5C544D] leading-relaxed line-clamp-2">
                            {ing.oneLiner}
                          </p>
                        </div>

                        {/* Dominant Flavor Dots + Pairing Count */}
                        <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {topFlavors.map((ax) => (
                              <span
                                key={ax.key}
                                className="text-[10px] font-mono px-2 py-0.5 rounded-md border"
                                style={{
                                  backgroundColor: ing.tintHex,
                                  borderColor: `${ing.colorHex}35`,
                                  color: '#3A322C',
                                }}
                              >
                                {ax.label} {ing.flavorProfile[ax.key]}/5
                              </span>
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-[#8C8178] shrink-0">
                            {ing.pairingIds.length} pares
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Load More Pagination Bar */}
              {visibleCount < filtered.length && (
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 pb-6">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="px-6 py-2.5 rounded-full bg-[#1A1512] hover:bg-[#2E2622] text-[#FAFAF8] text-xs font-medium transition-colors cursor-pointer"
                  >
                    Mostrar mais ingredientes (+
                    {Math.min(PAGE_SIZE, filtered.length - visibleCount)})
                  </button>
                  <span className="text-[11px] font-mono text-[#7A726B] tabular-nums">
                    A mostrar {displayed.length.toLocaleString('pt-PT')} de{' '}
                    {filtered.length.toLocaleString('pt-PT')}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Right Editorial Ingredient Inspector (Side Rail on lg+, Full Overlay on mobile when clicked) */}
      {selected && (
        <aside className="atlas-fade fixed inset-0 z-40 lg:static lg:inset-auto lg:z-10 w-full lg:w-[410px] xl:w-[440px] h-full bg-white lg:border-l border-black/[0.08] flex flex-col shadow-[0_0_40px_rgba(26,21,18,0.1)] shrink-0">
          {/* Luminous Ingredient Color Banner */}
          <div
            className="p-5 sm:p-6 border-b border-black/[0.08] relative"
            style={{ backgroundColor: selected.tintHex }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{ backgroundColor: selected.colorHex }}
            />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className="w-11 h-11 rounded-2xl shrink-0 shadow-sm border border-black/10 flex items-center justify-center"
                  style={{ backgroundColor: selected.colorHex }}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-white/45" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6E645C]">
                    {selected.subCategory ?? selected.category} · {selected.originNote}
                  </div>
                  <h2 className="font-editorial text-2xl font-normal text-[#1A1512] leading-tight mt-0.5">
                    {selected.name}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1.5 rounded-lg bg-white/75 hover:bg-white text-[#5C544D] hover:text-[#1A1512] cursor-pointer shrink-0"
                aria-label="Fechar ingrediente"
                title="Fechar painel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            <p className="text-[13.5px] text-[#2E2723] leading-[1.65]">{selected.oneLiner}</p>

            {/* Flavor Profile Visual Equalizer */}
            <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.07] p-4 space-y-2.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                Perfil Sensorial (0 – 5)
              </div>
              <div className="space-y-2">
                {FLAVOR_AXES.map((ax) => {
                  const val = selected.flavorProfile[ax.key];
                  return (
                    <div key={ax.key} className="flex items-center gap-3">
                      <span className="w-28 text-[11.5px] text-[#4A423C] shrink-0">
                        {ax.label}
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-black/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${(val / 5) * 100}%`,
                            backgroundColor: val > 0 ? selected.colorHex : 'transparent',
                            opacity: 0.45 + val * 0.11,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[10.5px] text-[#6E645C] w-5 text-right">
                        {val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chef Secret Plate (Espresso + Warm Saffron) */}
            <div className="rounded-2xl bg-[#1A1512] text-[#FAFAF8] p-4 border-l-2 border-[#D4A843] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4A843]">
                <ChefHat className="w-3.5 h-3.5" />
                Segredo de Chef
              </div>
              <p className="text-[12.5px] text-[#EFECE6] leading-relaxed">{selected.chefSecret}</p>
            </div>

            {/* Role & Temperature */}
            <div className="grid grid-cols-1 gap-3">
              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178] mb-1">
                  <Thermometer className="w-3.5 h-3.5 text-[#B84A2E]" />
                  Temperatura &amp; Ponto Ideal
                </div>
                <p className="text-xs font-medium text-[#1A1512] leading-relaxed">
                  {selected.idealTemp}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAF8] border border-black/[0.07] p-3.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178] mb-1">
                  Papel na Cozinha &amp; Conservação
                </div>
                <p className="text-xs text-[#3A322C] leading-relaxed">{selected.culinaryRole}</p>
                <p className="text-[11.5px] text-[#6E645C] mt-1.5 pt-1.5 border-t border-black/[0.06]">
                  <strong>Guardar:</strong> {selected.storageTip}
                </p>
              </div>
            </div>

            {/* Interactive Flavor Pairings (Click to jump!) */}
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                Harmonizações Perfeitas (clica para explorar)
              </div>
              <div className="flex flex-wrap gap-2">
                {selected.pairingIds.map((pid) => {
                  const partner = CULINARY_INGREDIENT_MAP.get(pid);
                  if (!partner) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setSelectedId(partner.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all hover:scale-[1.02] cursor-pointer"
                      style={{
                        backgroundColor: partner.tintHex,
                        borderColor: `${partner.colorHex}45`,
                        color: '#1A1512',
                      }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: partner.colorHex }}
                      />
                      <span>{partner.name.split('(')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Linked Techniques */}
            {selected.techniqueIds.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-black/[0.07]">
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                  Técnicas onde brilha
                </div>
                <div className="space-y-1.5">
                  {selected.techniqueIds.map((tid) => {
                    const tech = CULINARY_TECHNIQUES.find((t) => t.id === tid);
                    if (!tech) return null;
                    return (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => onOpenTechnique(tech.id)}
                        className="w-full text-left px-3 py-2.5 rounded-xl bg-[#FAFAF8] hover:bg-[#1A1512] hover:text-[#FAFAF8] border border-black/[0.08] transition-all flex items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Flame className="w-3.5 h-3.5 text-[#B84A2E] group-hover:text-[#D4A843] shrink-0" />
                          <span className="text-xs font-medium truncate">{tech.name}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};
