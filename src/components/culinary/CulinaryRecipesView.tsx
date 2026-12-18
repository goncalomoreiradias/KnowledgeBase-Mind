import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Clock,
  Download,
  Eye,
  Flame,
  Gauge,
  Heart,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Thermometer,
  Timer,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { SIGNATURE_RECIPES } from '../../data/culinaryRecipes';
import { normalizeText } from '../../engine/graphEngine';
import { useCulinaryState } from '../../hooks/useCulinaryState';
import { useMobileEdgeSwipeBack } from '../../hooks/useMobileEdgeSwipeBack';
import type { CulinaryRecipe, RecipeCategory } from '../../types/culinary';

const CATEGORIES: (RecipeCategory | 'Todas' | 'As Minhas' | 'Favoritas')[] = [
  'Todas',
  'Salgados & Massas',
  'Churrascos & Grelha',
  'Assados & Forno',
  'Mar & Peixe',
  'Doces & Pastelaria',
  'Molhos & Bases',
  'As Minhas',
  'Favoritas',
];

function formatAmount(amount: number | null, scale: number): string {
  if (amount === null) return '';
  const scaled = amount * scale;
  if (Number.isInteger(scaled)) return String(scaled);
  return scaled < 10 ? scaled.toFixed(1).replace(/\.0$/, '') : String(Math.round(scaled));
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface StepTimerProps {
  minutes: number;
}

const StepTimerPill: React.FC<StepTimerProps> = ({ minutes }) => {
  const totalSec = Math.max(15, Math.round(minutes * 60));
  const [remaining, setRemaining] = useState(totalSec);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setRemaining(totalSec);
    setRunning(false);
  }, [totalSec]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const done = remaining === 0;

  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1A1512] text-[#FAFAF8] text-[11px] font-mono">
      <Timer className={`w-3 h-3 ${done ? 'text-emerald-400' : 'text-[#D4A843]'}`} />
      <span className="tabular-nums">{done ? 'PRONTO!' : formatSeconds(remaining)}</span>
      {!done && (
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          className="p-0.5 rounded hover:bg-white/15 cursor-pointer"
          title={running ? 'Pausar temporizador' : 'Iniciar temporizador'}
        >
          {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
        </button>
      )}
      {remaining !== totalSec && (
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setRemaining(totalSec);
          }}
          className="p-0.5 rounded hover:bg-white/15 cursor-pointer"
          title="Repor temporizador"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

interface CulinaryRecipesViewProps {
  onOpenCreator: (recipeToEdit?: CulinaryRecipe) => void;
  onOpenTechnique: (techniqueId: string) => void;
}

export const CulinaryRecipesView: React.FC<CulinaryRecipesViewProps> = ({
  onOpenCreator,
  onOpenTechnique,
}) => {
  const { state, toggleFavoriteRecipe, markRecipeCooked } = useCulinaryState();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<
    RecipeCategory | 'Todas' | 'As Minhas' | 'Favoritas'
  >('Todas');
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);
  useMobileEdgeSwipeBack(() => setActiveRecipeId(null), Boolean(activeRecipeId));
  const [scale, setScale] = useState<number>(1);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [exportedFeedback, setExportedFeedback] = useState(false);

  const allRecipes = useMemo(
    () => [...state.userRecipes, ...SIGNATURE_RECIPES],
    [state.userRecipes]
  );

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return allRecipes.filter((r) => {
      if (category === 'As Minhas' && !r.isUserCreated) return false;
      if (category === 'Favoritas' && !state.favoriteRecipeIds.includes(r.id)) return false;
      if (
        category !== 'Todas' &&
        category !== 'As Minhas' &&
        category !== 'Favoritas' &&
        r.category !== category
      ) {
        return false;
      }
      if (!q) return true;
      const blob = normalizeText(
        `${r.title} ${r.subtitle} ${r.category} ${r.ingredients.map((i) => i.name).join(' ')}`
      );
      return blob.includes(q);
    });
  }, [allRecipes, category, query, state.favoriteRecipeIds]);

  const activeRecipe = useMemo(
    () => (activeRecipeId ? allRecipes.find((r) => r.id === activeRecipeId) ?? null : null),
    [activeRecipeId, allRecipes]
  );

  const openRecipe = (recipe: CulinaryRecipe) => {
    setActiveRecipeId(recipe.id);
    setScale(1);
    setCheckedIngredients({});
    setCompletedSteps({});
    setExportedFeedback(false);
  };

  const handleExportRecipeMd = (r: CulinaryRecipe) => {
    const lines = [
      `# ${r.title}`,
      `> ${r.subtitle}`,
      ``,
      `- **Categoria:** ${r.category} | **Dificuldade:** ${r.difficulty}`,
      `- **Doses:** ${Math.round(r.servings * scale)} | **Prep:** ${r.prepMinutes} min | **Cozedura:** ${r.cookMinutes} min`,
      `- **Instrumentos:** ${r.equipment.join(', ')}`,
      ``,
      `## Ingredientes`,
      ...r.ingredients.map(
        (i) =>
          `- ${formatAmount(i.amount, scale)} ${i.unit} **${i.name}**${
            i.prepNote ? ` (${i.prepNote})` : ''
          }`
      ),
      ``,
      `## Preparação Passo a Passo`,
      ...r.steps.map(
        (s) =>
          `${s.order}. **${s.title}** — ${s.instruction}\n   - *Instrumento:* ${s.instrument}${
            s.temperature ? ` | *Temp:* ${s.temperature}` : ''
          }${s.durationLabel ? ` | *Tempo:* ${s.durationLabel}` : ''}${
            s.speedOrIntensity ? ` | *Intensidade/Vel.:* ${s.speedOrIntensity}` : ''
          }`
      ),
      ``,
      `## Empratamento & Acabamento`,
      r.finishingTouch,
    ];
    const md = lines.join('\n');
    navigator.clipboard?.writeText(md).catch(() => {});
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receita-${r.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setExportedFeedback(true);
    setTimeout(() => setExportedFeedback(false), 2200);
  };

  // FULL EDITORIAL RECIPE VIEW (with Scaler, Mise en Place & Step Timers!)
  if (activeRecipe) {
    const isFav = state.favoriteRecipeIds.includes(activeRecipe.id);
    const cookedTimes = state.cookedCounts[activeRecipe.id] ?? 0;

    return (
      <div className="flex-1 overflow-y-auto bg-[#FAFAF8]">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-7">
          {/* Top Navigation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveRecipeId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C544D] hover:text-[#1A1512] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao Caderno de Receitas
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {activeRecipe.isUserCreated && (
                <button
                  type="button"
                  onClick={() => onOpenCreator(activeRecipe)}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-black/[0.04] border border-black/[0.1] text-xs font-medium text-[#1A1512] cursor-pointer"
                >
                  Editar a Minha Receita
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleFavoriteRecipe(activeRecipe.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer ${
                  isFav
                    ? 'bg-[#B84A2E] text-white border-[#B84A2E]'
                    : 'bg-white text-[#1A1512] border-black/[0.1]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                {isFav ? 'Favorita' : 'Guardar'}
              </button>

              <button
                type="button"
                onClick={() => markRecipeCooked(activeRecipe.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1A1512] hover:bg-[#2F2722] text-[#FAFAF8] text-xs font-medium cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-[#D4A843]" />
                Cozinhei {cookedTimes > 0 ? `(${cookedTimes}×)` : ''}
              </button>

              <button
                type="button"
                onClick={() => handleExportRecipeMd(activeRecipe)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-black/[0.04] border border-black/[0.1] text-xs font-medium text-[#1A1512] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#8C8178]" />
                {exportedFeedback ? 'Exportada ✓' : 'Exportar (.md)'}
              </button>
            </div>
          </div>

          {/* Editorial Cover Card */}
          <div className="rounded-3xl bg-white border border-black/[0.09] shadow-[0_16px_48px_-20px_rgba(26,21,18,0.16)] overflow-hidden">
            {activeRecipe.coverImage ? (
              <div className="relative h-60 sm:h-80 w-full overflow-hidden">
                <img
                  src={activeRecipe.coverImage}
                  alt={activeRecipe.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1512]/85 via-[#1A1512]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-8 sm:right-8 text-[#FAFAF8] space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#E6C77E]">
                    <span>{activeRecipe.category}</span>
                    <span>·</span>
                    <span>{activeRecipe.difficulty}</span>
                    {activeRecipe.isUserCreated && (
                      <>
                        <span>·</span>
                        <span>Receita Pessoal</span>
                      </>
                    )}
                  </div>
                  <h1 className="font-editorial text-2xl sm:text-[38px] font-normal leading-[1.08]">
                    {activeRecipe.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#E8E2D9] max-w-2xl">
                    {activeRecipe.subtitle}
                  </p>
                </div>
              </div>
            ) : (
              <div
                className="p-6 sm:p-8 text-[#FAFAF8]"
                style={{
                  background: `linear-gradient(135deg, #1A1512 0%, ${activeRecipe.colorHex} 145%)`,
                }}
              >
                <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#E6C77E]">
                  {activeRecipe.category} · {activeRecipe.difficulty} · A Minha Cozinha
                </div>
                <h1 className="font-editorial text-3xl sm:text-[38px] font-normal leading-tight mt-1">
                  {activeRecipe.title}
                </h1>
                <p className="text-sm text-[#E8E2D9] mt-1.5">{activeRecipe.subtitle}</p>
              </div>
            )}

            {/* Telemetry Bar */}
            <div className="px-6 sm:px-8 py-4 bg-[#FAFAF8] border-b border-black/[0.07] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#3A322C]">
                  <Clock className="w-3.5 h-3.5 text-[#B84A2E]" />
                  <strong>Prep:</strong> {activeRecipe.prepMinutes} min
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#3A322C]">
                  <Flame className="w-3.5 h-3.5 text-[#C68B2C]" />
                  <strong>Cozedura:</strong> {activeRecipe.cookMinutes} min
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#3A322C]">
                  <Users className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  <strong>Doses:</strong> {Math.round(activeRecipe.servings * scale)} pessoas
                </span>
              </div>

              {/* Live Dose Scaler */}
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#8C8178]">
                  Escalar
                </span>
                {[0.5, 1, 1.5, 2].map((mult) => (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => setScale(mult)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                      scale === mult
                        ? 'bg-[#1A1512] text-[#D4A843]'
                        : 'bg-white border border-black/[0.09] text-[#5C544D] hover:text-[#1A1512]'
                    }`}
                  >
                    {mult === 1 ? 'Base' : `×${mult}`}
                  </button>
                ))}
              </div>
            </div>

            {activeRecipe.chefNote && (
              <div className="px-6 sm:px-8 py-4 bg-[#FBF6EC] border-b border-[#D4A843]/30 text-xs text-[#4A3510] leading-relaxed flex items-start gap-2.5">
                <ChefHat className="w-4 h-4 text-[#B67B42] shrink-0 mt-0.5" />
                <span>
                  <strong>Nota do Chef:</strong> {activeRecipe.chefNote}
                </span>
              </div>
            )}

            {/* Main 2-Column Layout: Mise en Place Ingredients + Interactive Timed Steps */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Mise en Place Checklist */}
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178] mb-3">
                    Mise en Place · Ingredientes ({activeRecipe.ingredients.length})
                  </div>
                  <div className="space-y-2">
                    {activeRecipe.ingredients.map((item) => {
                      const checked = Boolean(checkedIngredients[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setCheckedIngredients((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                            checked
                              ? 'bg-[#FAFAF8] border-black/[0.05] opacity-55 line-through'
                              : 'bg-white hover:bg-[#FAF6F0] border-black/[0.08]'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full mt-1 shrink-0 border border-black/15"
                            style={{ backgroundColor: item.colorHex ?? activeRecipe.colorHex }}
                          />
                          <div className="min-w-0 flex-1 text-xs leading-snug">
                            <span className="font-mono font-semibold text-[#1A1512]">
                              {formatAmount(item.amount, scale)} {item.unit}
                            </span>{' '}
                            <span className="text-[#2E2723]">{item.name}</span>
                            {item.prepNote && (
                              <span className="block text-[11px] text-[#8C8178] mt-0.5">
                                {item.prepNote}
                              </span>
                            )}
                          </div>
                          {checked && <Check className="w-3.5 h-3.5 text-[#2D6A4F] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Equipment */}
                {activeRecipe.equipment.length > 0 && (
                  <div className="rounded-2xl bg-[#FAFAF8] border border-black/[0.07] p-4 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178] flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#B84A2E]" />
                      Instrumentos Necessários
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRecipe.equipment.map((eq) => (
                        <span
                          key={eq}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-black/[0.08] text-[#1A1512]"
                        >
                          {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeRecipe.techniqueIds.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                      Técnicas Utilizadas
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRecipe.techniqueIds.map((tid) => (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => onOpenTechnique(tid)}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#1A1512] text-[#D4A843] hover:bg-[#2F2722] cursor-pointer"
                        >
                          Ver técnica →
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Step-by-Step Interactive Kitchen Execution with Live Timers */}
              <div className="lg:col-span-8 space-y-4">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8178]">
                  Modo Cozinha · Passo a Passo (Instrumento · Temp. · Tempo · Intensidade)
                </div>

                <div className="space-y-4">
                  {activeRecipe.steps.map((step) => {
                    const isDone = Boolean(completedSteps[step.id]);
                    return (
                      <div
                        key={step.id}
                        className={`rounded-2xl border p-5 transition-all space-y-3 ${
                          isDone
                            ? 'bg-[#FAFAF8] border-black/[0.06] opacity-70'
                            : 'bg-white border-black/[0.09] shadow-[0_4px_18px_-10px_rgba(26,21,18,0.08)]'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                setCompletedSteps((prev) => ({
                                  ...prev,
                                  [step.id]: !prev[step.id],
                                }))
                              }
                              className={`w-7 h-7 rounded-lg font-mono text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                                isDone
                                  ? 'bg-[#2D6A4F] text-white'
                                  : 'bg-[#1A1512] text-[#D4A843]'
                              }`}
                              title="Marcar passo como feito"
                            >
                              {isDone ? <Check className="w-3.5 h-3.5" /> : `0${step.order}`}
                            </button>
                            <h3 className="text-[15px] font-semibold text-[#1A1512]">
                              {step.title}
                            </h3>
                          </div>

                          {step.durationMinutes && step.durationMinutes > 0 && (
                            <StepTimerPill minutes={step.durationMinutes} />
                          )}
                        </div>

                        {/* Spec Pills: Instrument, Temp, Duration, Speed */}
                        <div className="flex flex-wrap gap-1.5 text-[11px]">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-black/[0.08] text-[#3A322C]">
                            <Utensils className="w-3 h-3 text-[#2D6A4F]" />
                            {step.instrument}
                          </span>
                          {step.temperature && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF2F0] border border-[#B84A2E]/25 text-[#8C2323]">
                              <Thermometer className="w-3 h-3" />
                              {step.temperature}
                            </span>
                          )}
                          {step.durationLabel && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FBF6EC] border border-[#D4A843]/35 text-[#7D5B1C]">
                              <Clock className="w-3 h-3" />
                              {step.durationLabel}
                            </span>
                          )}
                          {step.speedOrIntensity && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAFAF8] border border-black/[0.08] text-[#5C544D]">
                              <Gauge className="w-3 h-3 text-[#8C8178]" />
                              {step.speedOrIntensity}
                            </span>
                          )}
                        </div>

                        <p className="text-[13.5px] text-[#2E2723] leading-[1.65]">
                          {step.instruction}
                        </p>

                        {step.sensoryCue && (
                          <div className="rounded-xl bg-[#FBF6EC] border border-[#D4A843]/35 px-3.5 py-2.5 text-xs text-[#593D10] flex items-start gap-2">
                            <Eye className="w-3.5 h-3.5 text-[#B67B42] shrink-0 mt-0.5" />
                            <span>
                              <strong>Pista Sensorial:</strong> {step.sensoryCue}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Final Plating & Finishing Touch */}
                <div className="rounded-2xl bg-[#1A1512] text-[#FAFAF8] p-5 border-l-2 border-[#D4A843] space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4A843]">
                    Empratamento &amp; Toque Final
                  </div>
                  <p className="text-[13px] text-[#EFECE6] leading-relaxed">
                    {activeRecipe.finishingTouch}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // GALLERY VIEW
  return (
    <div className="flex-1 overflow-y-auto bg-[#FAFAF8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-7">
        {/* Editorial Magazine Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-black/[0.08]">
          <div>
            <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#B84A2E]">
              Caderno Gastronómico · {allRecipes.length} Receitas
            </div>
            <h1 className="font-editorial text-3xl sm:text-[38px] font-normal text-[#1A1512] leading-tight mt-0.5">
              Receitas de Assinatura &amp; Autor
            </h1>
            <p className="text-xs sm:text-[13.5px] text-[#5C544D] mt-1">
              Salgados, churrascos, assados, peixe, sobremesas e bases — cada passo com
              instrumento, temperatura, intensidade e temporizador integrado.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-[#8C8A82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar prato ou ingrediente..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-black/[0.1] text-xs text-[#1A1512] outline-none focus:border-[#B84A2E]/50"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8A82] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenCreator()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A1512] hover:bg-[#2F2722] text-[#FAFAF8] text-xs font-medium cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5 text-[#D4A843]" />
              <span>Criar Receita</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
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
              {cat === 'As Minhas' && state.userRecipes.length > 0
                ? ` (${state.userRecipes.length})`
                : ''}
            </button>
          ))}
        </div>

        {/* Visual Editorial Recipe Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-black/[0.08] p-12 text-center space-y-3">
            <ChefHat className="w-6 h-6 text-[#8C8178] mx-auto" />
            <p className="text-sm font-medium text-[#1A1512]">
              Nenhuma receita encontrada neste filtro.
            </p>
            <button
              type="button"
              onClick={() => onOpenCreator()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A1512] text-[#FAFAF8] text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#D4A843]" />
              Criar a minha primeira receita
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => {
              const isFav = state.favoriteRecipeIds.includes(r.id);
              return (
                <article
                  key={r.id}
                  onClick={() => openRecipe(r)}
                  className="group rounded-3xl bg-white border border-black/[0.08] hover:border-black/[0.22] shadow-[0_6px_24px_-14px_rgba(26,21,18,0.12)] hover:shadow-[0_20px_44px_-18px_rgba(26,21,18,0.22)] transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
                >
                  {/* Photo or Rich Color Header */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#1A1512]">
                    {r.coverImage ? (
                      <img
                        src={r.coverImage}
                        alt={r.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex flex-col justify-end p-5"
                        style={{
                          background: `linear-gradient(135deg, #1A1512 0%, ${r.colorHex} 140%)`,
                        }}
                      >
                        <span className="font-editorial italic text-xl text-[#FAFAF8]/90">
                          A Minha Cozinha
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#1A1512]/80 backdrop-blur-md text-[#FAFAF8]">
                        {r.category}
                      </span>
                      {r.isUserCreated && (
                        <span className="text-[10px] font-mono uppercase px-2 py-1 rounded-full bg-[#D4A843] text-[#1A1512] font-semibold">
                          Minha
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavoriteRecipe(r.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#B84A2E] text-[#B84A2E]' : 'text-[#5C544D]'
                        }`}
                      />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/95">
                      <span>{r.prepMinutes + r.cookMinutes} min total</span>
                      <span>
                        {r.servings} doses · {r.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="font-editorial text-[21px] font-normal text-[#1A1512] leading-snug group-hover:text-[#B84A2E] transition-colors">
                        {r.title}
                      </h3>
                      <p className="text-xs text-[#5C544D] leading-relaxed line-clamp-2">
                        {r.subtitle}
                      </p>
                    </div>

                    {/* Natural Ingredient Color Swatch Strip */}
                    <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                      <div className="flex items-center -space-x-1">
                        {r.ingredients.slice(0, 6).map((ing) => (
                          <span
                            key={ing.id}
                            title={ing.name}
                            className="w-4 h-4 rounded-full border-2 border-white shadow-xs"
                            style={{ backgroundColor: ing.colorHex ?? r.colorHex }}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[#8C8178]">
                        {r.ingredients.length} ingr. · {r.steps.length} passos
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
