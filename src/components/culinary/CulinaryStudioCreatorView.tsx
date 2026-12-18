import React, { useMemo, useState } from 'react';
import {
  Check,
  ChefHat,
  Clock,
  Eye,
  Flame,
  Gauge,
  Plus,
  Search,
  Thermometer,
  Trash2,
  Utensils,
} from 'lucide-react';
import {
  ALL_CULINARY_INGREDIENTS,
  CULINARY_INGREDIENT_MAP,
  CULINARY_SEARCH_INDEX,
} from '../../data/culinaryCatalog';
import { normalizeText } from '../../engine/graphEngine';
import { useCulinaryState } from '../../hooks/useCulinaryState';
import {
  KITCHEN_INSTRUMENTS,
  SPEED_INTENSITY_PRESETS,
  type CulinaryRecipe,
  type RecipeCategory,
  type RecipeIngredientLine,
  type RecipeStep,
} from '../../types/culinary';

const RECIPE_CATEGORIES: RecipeCategory[] = [
  'Salgados & Massas',
  'Churrascos & Grelha',
  'Assados & Forno',
  'Mar & Peixe',
  'Doces & Pastelaria',
  'Molhos & Bases',
];

const UNITS = ['g', 'kg', 'ml', 'dl', 'col. sopa', 'col. chá', 'un', 'dentes', 'ramos', 'q.b.'];

const COLOR_SWATCHES = [
  { label: 'Terracota', hex: '#C83E2B' },
  { label: 'Açafrão', hex: '#C68B2C' },
  { label: 'Manjericão', hex: '#2D6A4F' },
  { label: 'Brasa', hex: '#8C2323' },
  { label: 'Vinho Porto', hex: '#631D2B' },
  { label: 'Atlântico', hex: '#3B6E8C' },
  { label: 'Cacau', hex: '#4A2C22' },
];

const COVER_OPTIONS = [
  { label: 'Sem foto (Cor editorial)', url: '' },
  { label: 'Mesa do Chef', url: '/images/culinary/hero-culinary.jpg' },
  { label: 'Massa & Burrata', url: '/images/culinary/dish-pasta.jpg' },
  { label: 'Churrasco & Brasa', url: '/images/culinary/dish-ribeye.jpg' },
  { label: 'Assado de Forno', url: '/images/culinary/dish-roast.jpg' },
  { label: 'Mar & Peixe', url: '/images/culinary/dish-seafood.jpg' },
  { label: 'Pastelaria & Doce', url: '/images/culinary/dish-cheesecake.jpg' },
];

function createBlankRecipe(): CulinaryRecipe {
  return {
    id: `my-rec-${Date.now()}`,
    title: '',
    subtitle: '',
    category: 'Salgados & Massas',
    difficulty: 'Intermédia',
    servings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    coverImage: '/images/culinary/hero-culinary.jpg',
    colorHex: '#C83E2B',
    chefNote: '',
    story: '',
    equipment: ['Frigideira Aço Inox'],
    techniqueIds: [],
    ingredients: [],
    steps: [
      {
        id: `st-${Date.now()}-1`,
        order: 1,
        title: 'Preparação & Base',
        instruction: '',
        instrument: 'Frigideira Aço Inox',
        temperature: 'Lume Médio (150 °C)',
        durationMinutes: 5,
        durationLabel: '5 min',
        speedOrIntensity: 'Lume Médio (controlado)',
        sensoryCue: '',
      },
    ],
    finishingTouch: '',
    isUserCreated: true,
  };
}

interface CulinaryStudioCreatorViewProps {
  initialRecipe?: CulinaryRecipe | null;
  onSavedAndViewRecipes: () => void;
}

export const CulinaryStudioCreatorView: React.FC<CulinaryStudioCreatorViewProps> = ({
  initialRecipe,
  onSavedAndViewRecipes,
}) => {
  const { state, upsertUserRecipe, deleteUserRecipe } = useCulinaryState();
  const [draft, setDraft] = useState<CulinaryRecipe>(() =>
    initialRecipe ? { ...initialRecipe } : createBlankRecipe()
  );
  const [pantrySearch, setPantrySearch] = useState('');
  const [customIngName, setCustomIngName] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  const matchingPantry = useMemo(() => {
    const q = normalizeText(pantrySearch);
    if (!q) return ALL_CULINARY_INGREDIENTS.slice(0, 14);
    const out = [];
    for (let i = 0; i < CULINARY_SEARCH_INDEX.length && out.length < 16; i++) {
      if (CULINARY_SEARCH_INDEX[i].blob.includes(q)) {
        out.push(ALL_CULINARY_INGREDIENTS[i]);
      }
    }
    return out;
  }, [pantrySearch]);

  const addPantryIngredient = (ingId: string) => {
    const found = CULINARY_INGREDIENT_MAP.get(ingId);
    if (!found) return;
    const line: RecipeIngredientLine = {
      id: `ing-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ingredientId: found.id,
      name: found.name.split('(')[0].trim(),
      amount: 100,
      unit: 'g',
      prepNote: '',
      colorHex: found.colorHex,
    };
    setDraft((prev) => ({ ...prev, ingredients: [...prev.ingredients, line] }));
  };

  const addCustomIngredient = () => {
    if (!customIngName.trim()) return;
    const line: RecipeIngredientLine = {
      id: `ing-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: customIngName.trim(),
      amount: 100,
      unit: 'g',
      prepNote: '',
      colorHex: draft.colorHex,
    };
    setDraft((prev) => ({ ...prev, ingredients: [...prev.ingredients, line] }));
    setCustomIngName('');
  };

  const updateIngredient = (id: string, patch: Partial<RecipeIngredientLine>) => {
    setDraft((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    }));
  };

  const removeIngredient = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((i) => i.id !== id),
    }));
  };

  const addStep = () => {
    setDraft((prev) => {
      const nextOrder = prev.steps.length + 1;
      const newStep: RecipeStep = {
        id: `st-${Date.now()}-${nextOrder}`,
        order: nextOrder,
        title: `Passo ${nextOrder}`,
        instruction: '',
        instrument: KITCHEN_INSTRUMENTS[0],
        temperature: '180 °C',
        durationMinutes: 10,
        durationLabel: '10 min',
        speedOrIntensity: SPEED_INTENSITY_PRESETS[1],
        sensoryCue: '',
      };
      return { ...prev, steps: [...prev.steps, newStep] };
    });
  };

  const updateStep = (id: string, patch: Partial<RecipeStep>) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const removeStep = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      steps: prev.steps
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1 })),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const usedEquipment = Array.from(new Set(draft.steps.map((s) => s.instrument).filter(Boolean)));
    const cleaned: CulinaryRecipe = {
      ...draft,
      title: draft.title.trim(),
      subtitle: draft.subtitle.trim() || `${draft.category} · Criação pessoal`,
      equipment: usedEquipment.length > 0 ? usedEquipment : draft.equipment,
      finishingTouch: draft.finishingTouch.trim() || 'Servir de imediato em pratos aquecidos.',
      coverImage: draft.coverImage || undefined,
    };
    upsertUserRecipe(cleaned);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2600);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#FAFAF8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/[0.08]">
          <div>
            <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#B84A2E]">
              A Minha Cozinha · Laboratório Pessoal de Receitas
            </div>
            <h1 className="font-editorial text-3xl sm:text-[38px] font-normal text-[#1A1512] leading-tight mt-0.5">
              Cria e aperfeiçoa as tuas receitas
            </h1>
            <p className="text-xs sm:text-[13.5px] text-[#5C544D] mt-1 max-w-2xl">
              Escolhe ingredientes da Despensa ou livres, define em cada etapa o{' '}
              <strong>instrumento, temperatura, tempo, velocidade/intensidade</strong> e pista
              sensorial — fica guardado com escalador de doses e temporizador pronto a cozinhar.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDraft(createBlankRecipe())}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF6F0] border border-black/[0.1] text-xs font-medium text-[#1A1512] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Nova Receita
            </button>
            <button
              type="button"
              onClick={onSavedAndViewRecipes}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1A1512] text-[#FAFAF8] text-xs font-medium cursor-pointer"
            >
              <ChefHat className="w-3.5 h-3.5 text-[#D4A843]" />
              Ver Caderno ({state.userRecipes.length})
            </button>
          </div>
        </div>

        {/* Saved Personal Recipes Strip */}
        {state.userRecipes.length > 0 && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
              As Tuas Receitas Guardadas ({state.userRecipes.length}) — clica para editar
            </div>
            <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {state.userRecipes.map((rec) => {
                const active = draft.id === rec.id;
                return (
                  <div
                    key={rec.id}
                    onClick={() => setDraft({ ...rec })}
                    className={`shrink-0 w-64 rounded-2xl border p-3.5 transition-all cursor-pointer flex items-start justify-between gap-2 ${
                      active
                        ? 'bg-[#1A1512] text-[#FAFAF8] border-[#1A1512]'
                        : 'bg-white hover:bg-[#FAF6F0] text-[#1A1512] border-black/[0.08]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: rec.colorHex }}
                        />
                        <span
                          className={`text-[9.5px] font-mono uppercase tracking-wider truncate ${
                            active ? 'text-[#D4A843]' : 'text-[#8C8178]'
                          }`}
                        >
                          {rec.category}
                        </span>
                      </div>
                      <div className="text-xs font-semibold truncate">{rec.title}</div>
                      <div
                        className={`text-[10.5px] mt-0.5 ${
                          active ? 'text-[#A8A098]' : 'text-[#6E645C]'
                        }`}
                      >
                        {rec.ingredients.length} ingr. · {rec.steps.length} passos
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteUserRecipe(rec.id);
                        if (draft.id === rec.id) setDraft(createBlankRecipe());
                      }}
                      className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-400 cursor-pointer shrink-0"
                      title="Apagar receita"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive Recipe Composer Form */}
        <form onSubmit={handleSave} className="space-y-6">
          {/* SECTION 1: Identity & Specs */}
          <div className="rounded-3xl bg-white border border-black/[0.09] p-5 sm:p-7 space-y-5 shadow-[0_6px_24px_-14px_rgba(26,21,18,0.08)]">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
              01 · Identidade do Prato &amp; Parâmetros Base
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A1512]">Nome da Receita *</label>
                <input
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="Ex: Picanha Maturada na Brasa com Manteiga de Miso & Alho"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-black/[0.1] focus:bg-white focus:border-[#B84A2E]/50 text-sm text-[#1A1512] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#1A1512]">
                  Descrição Curta / Destaque
                </label>
                <input
                  type="text"
                  value={draft.subtitle}
                  onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                  placeholder="Ex: Selagem violenta a 250 °C + descanso e chimichurri fumado"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF8] border border-black/[0.1] focus:bg-white focus:border-[#B84A2E]/50 text-sm text-[#1A1512] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="col-span-2 sm:col-span-1 space-y-1">
                <label className="text-[11px] font-mono text-[#6E645C]">Categoria</label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value as RecipeCategory })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-medium text-[#1A1512] outline-none"
                >
                  {RECIPE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#6E645C]">Dificuldade</label>
                <select
                  value={draft.difficulty}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      difficulty: e.target.value as CulinaryRecipe['difficulty'],
                    })
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-medium text-[#1A1512] outline-none"
                >
                  <option value="Acessível">Acessível</option>
                  <option value="Intermédia">Intermédia</option>
                  <option value="Chef">Chef</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#6E645C]">Doses</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={draft.servings}
                  onChange={(e) => setDraft({ ...draft, servings: Number(e.target.value) || 2 })}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-mono text-[#1A1512] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#6E645C]">Prep (min)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.prepMinutes}
                  onChange={(e) =>
                    setDraft({ ...draft, prepMinutes: Number(e.target.value) || 0 })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-mono text-[#1A1512] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#6E645C]">Cozedura (min)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.cookMinutes}
                  onChange={(e) =>
                    setDraft({ ...draft, cookMinutes: Number(e.target.value) || 0 })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-mono text-[#1A1512] outline-none"
                />
              </div>
            </div>

            {/* Visual Color Accent + Cover Photo Selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-black/[0.06]">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-[#6E645C]">
                  Cor Representativa do Prato
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_SWATCHES.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      onClick={() => setDraft({ ...draft, colorHex: sw.hex })}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                        draft.colorHex === sw.hex
                          ? 'bg-[#1A1512] text-[#FAFAF8] border-[#1A1512]'
                          : 'bg-[#FAFAF8] text-[#4A423C] border-black/[0.08]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: sw.hex }}
                      />
                      {sw.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-[#6E645C]">
                  Fotografia de Capa Editorial
                </label>
                <select
                  value={draft.coverImage ?? ''}
                  onChange={(e) => setDraft({ ...draft, coverImage: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs font-medium text-[#1A1512] outline-none"
                >
                  {COVER_OPTIONS.map((co) => (
                    <option key={co.label} value={co.url}>
                      {co.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 2: Interactive Pantry + Custom Ingredient Picker */}
          <div className="rounded-3xl bg-white border border-black/[0.09] p-5 sm:p-7 space-y-5 shadow-[0_6px_24px_-14px_rgba(26,21,18,0.08)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                02 · Selecionar Ingredientes ({draft.ingredients.length} adicionados)
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#8C8178] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pantrySearch}
                  onChange={(e) => setPantrySearch(e.target.value)}
                  placeholder="Filtrar ingredientes da Despensa..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#FAFAF8] border border-black/[0.09] text-xs outline-none"
                />
              </div>
            </div>

            {/* Quick Click Color-Coded Pantry Chips */}
            <div className="flex flex-wrap gap-1.5">
              {matchingPantry.map((ing) => (
                <button
                  key={ing.id}
                  type="button"
                  onClick={() => addPantryIngredient(ing.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium hover:scale-[1.02] transition-all cursor-pointer"
                  style={{
                    backgroundColor: ing.tintHex,
                    borderColor: `${ing.colorHex}45`,
                    color: '#1A1512',
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: ing.colorHex }}
                  />
                  <span>+ {ing.name.split('(')[0].trim()}</span>
                </button>
              ))}
            </div>

            {/* Add Custom Ingredient Free Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customIngName}
                onChange={(e) => setCustomIngName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomIngredient();
                  }
                }}
                placeholder="Ou escreve outro ingrediente livre (ex: Massa Fusilli, Natas, Cebola Roxa)..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAFAF8] border border-black/[0.1] text-xs text-[#1A1512] outline-none focus:bg-white focus:border-[#B84A2E]/50"
              />
              <button
                type="button"
                onClick={addCustomIngredient}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1A1512] text-[#FAFAF8] text-xs font-medium cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-[#D4A843]" />
                Juntar
              </button>
            </div>

            {/* Selected Ingredient Lines */}
            {draft.ingredients.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-black/[0.06]">
                {draft.ingredients.map((line) => (
                  <div
                    key={line.id}
                    className="grid grid-cols-12 gap-2 items-center bg-[#FAFAF8] rounded-xl p-2.5 border border-black/[0.07]"
                  >
                    <div className="col-span-12 sm:col-span-4 flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: line.colorHex ?? draft.colorHex }}
                      />
                      <input
                        type="text"
                        value={line.name}
                        onChange={(e) => updateIngredient(line.id, { name: e.target.value })}
                        className="flex-1 bg-white px-2.5 py-1.5 rounded-lg border border-black/[0.08] text-xs font-medium text-[#1A1512] outline-none"
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      <input
                        type="number"
                        step="0.5"
                        value={line.amount ?? ''}
                        onChange={(e) =>
                          updateIngredient(line.id, {
                            amount: e.target.value === '' ? null : Number(e.target.value),
                          })
                        }
                        placeholder="Qtd"
                        className="w-full bg-white px-2.5 py-1.5 rounded-lg border border-black/[0.08] text-xs font-mono text-[#1A1512] outline-none"
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      <select
                        value={line.unit}
                        onChange={(e) => updateIngredient(line.id, { unit: e.target.value })}
                        className="w-full bg-white px-2 py-1.5 rounded-lg border border-black/[0.08] text-xs text-[#1A1512] outline-none"
                      >
                        {UNITS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-3 sm:col-span-3">
                      <input
                        type="text"
                        value={line.prepNote ?? ''}
                        onChange={(e) => updateIngredient(line.id, { prepNote: e.target.value })}
                        placeholder="Prep (ex: picado fino)"
                        className="w-full bg-white px-2.5 py-1.5 rounded-lg border border-black/[0.08] text-xs text-[#5C544D] outline-none"
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeIngredient(line.id)}
                        className="p-1.5 rounded-lg text-[#8C8178] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 3: Structured Chef Step Builder (Instrument, Temp, Time, Speed, Sensory Cue) */}
          <div className="rounded-3xl bg-white border border-black/[0.09] p-5 sm:p-7 space-y-5 shadow-[0_6px_24px_-14px_rgba(26,21,18,0.08)]">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                03 · Passo a Passo Técnico (Instrumento · Temperatura · Tempo · Velocidade)
              </div>
              <button
                type="button"
                onClick={addStep}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1512] text-[#FAFAF8] text-xs font-medium cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#D4A843]" />
                Adicionar Passo
              </button>
            </div>

            <div className="space-y-4">
              {draft.steps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl bg-[#FAFAF8] border border-black/[0.08] p-4 sm:p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-1">
                      <span className="w-7 h-7 rounded-lg bg-[#1A1512] text-[#D4A843] font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                        0{step.order}
                      </span>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => updateStep(step.id, { title: e.target.value })}
                        placeholder="Título do passo (ex: Selagem na frigideira de ferro)"
                        className="flex-1 bg-white px-3 py-1.5 rounded-xl border border-black/[0.09] text-xs font-semibold text-[#1A1512] outline-none"
                      />
                    </div>
                    {draft.steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeStep(step.id)}
                        className="p-1.5 rounded-lg text-[#8C8178] hover:text-rose-600 cursor-pointer"
                        title="Remover passo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* 4 Kitchen Technical Parameters */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E645C] flex items-center gap-1">
                        <Utensils className="w-3 h-3 text-[#2D6A4F]" /> Instrumento
                      </label>
                      <select
                        value={step.instrument}
                        onChange={(e) => updateStep(step.id, { instrument: e.target.value })}
                        className="w-full bg-white px-2.5 py-2 rounded-xl border border-black/[0.09] text-xs text-[#1A1512] outline-none"
                      >
                        {KITCHEN_INSTRUMENTS.map((ins) => (
                          <option key={ins} value={ins}>
                            {ins}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E645C] flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-[#B84A2E]" /> Temperatura
                      </label>
                      <input
                        type="text"
                        value={step.temperature ?? ''}
                        onChange={(e) => updateStep(step.id, { temperature: e.target.value })}
                        placeholder="Ex: 180 °C · 54 °C int."
                        className="w-full bg-white px-2.5 py-2 rounded-xl border border-black/[0.09] text-xs text-[#1A1512] outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E645C] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#C68B2C]" /> Tempo (min)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={step.durationMinutes ?? ''}
                        onChange={(e) => {
                          const v = e.target.value === '' ? undefined : Number(e.target.value);
                          updateStep(step.id, {
                            durationMinutes: v,
                            durationLabel: v ? `${v} min` : undefined,
                          });
                        }}
                        placeholder="Ex: 12"
                        className="w-full bg-white px-2.5 py-2 rounded-xl border border-black/[0.09] text-xs font-mono text-[#1A1512] outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6E645C] flex items-center gap-1">
                        <Gauge className="w-3 h-3 text-[#6E645C]" /> Velocidade / Intensidade
                      </label>
                      <input
                        list={`speed-presets-${step.id}`}
                        type="text"
                        value={step.speedOrIntensity ?? ''}
                        onChange={(e) =>
                          updateStep(step.id, { speedOrIntensity: e.target.value })
                        }
                        placeholder="Ex: Vel. 4 / Fogo Indireto"
                        className="w-full bg-white px-2.5 py-2 rounded-xl border border-black/[0.09] text-xs text-[#1A1512] outline-none"
                      />
                      <datalist id={`speed-presets-${step.id}`}>
                        {SPEED_INTENSITY_PRESETS.map((p) => (
                          <option key={p} value={p} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={step.instruction}
                    onChange={(e) => updateStep(step.id, { instruction: e.target.value })}
                    placeholder="Explica exatamente como se executa este passo..."
                    className="w-full bg-white px-3 py-2 rounded-xl border border-black/[0.09] text-xs text-[#1A1512] outline-none resize-none"
                  />

                  <div className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#C68B2C] shrink-0" />
                    <input
                      type="text"
                      value={step.sensoryCue ?? ''}
                      onChange={(e) => updateStep(step.id, { sensoryCue: e.target.value })}
                      placeholder="Pista sensorial opcional (ex: quando espumar dourado e cheirar a avelã tostada)..."
                      className="flex-1 bg-white px-3 py-1.5 rounded-lg border border-[#D4A843]/35 text-xs text-[#4A3510] outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: Finishing Touch & Save */}
          <div className="rounded-3xl bg-[#1A1512] text-[#FAFAF8] p-6 sm:p-7 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex-1 space-y-2">
              <label className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#D4A843] flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                Empratamento &amp; Toque Final
              </label>
              <input
                type="text"
                value={draft.finishingTouch}
                onChange={(e) => setDraft({ ...draft, finishingTouch: e.target.value })}
                placeholder="Ex: Finalizar com flor de sal, azeite em cru, raspa de limão e ervas frescas..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-[#FAFAF8] placeholder:text-[#A8A098] outline-none focus:border-[#D4A843]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D4A843] hover:bg-[#E0B95C] text-[#1A1512] text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Check className="w-4 h-4" />
              {savedToast ? 'Receita Guardada na Minha Cozinha ✓' : 'Guardar Receita'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
