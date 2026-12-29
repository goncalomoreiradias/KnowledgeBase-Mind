import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  Calculator,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BANKING_GLOSSARY, findBankingPillar } from '../../data/banking';
import { normalizeText } from '../../engine/graphEngine';
import type { BankingGlossaryTerm, BankingPillarId } from '../../types/banking';

interface BankingGlossarySimulatorsViewProps {
  initialQuery?: string;
  onOpenTopicInPanorama: (pillarId: BankingPillarId, topicId?: string) => void;
}

type SimulatorMode = 'bond' | 'mortgage' | 'cet1';

const CATEGORIES: (BankingGlossaryTerm['category'] | 'Todas')[] = [
  'Todas',
  'Política Monetária',
  'Banca Comercial',
  'Mercados & Ativos',
  'Avaliação & Rácios',
  'Pagamentos',
  'Risco & Regulação',
];

function computeBondPrice(face: number, couponPct: number, ytmPct: number, years: number): number {
  const c = (face * couponPct) / 100;
  const r = ytmPct / 100;
  if (r <= 0.0001) return face + c * years;
  let pv = 0;
  for (let t = 1; t <= years; t++) {
    pv += c / Math.pow(1 + r, t);
  }
  pv += face / Math.pow(1 + r, years);
  return pv;
}

function computeMonthlyPayment(principal: number, annualRatePct: number, years: number): number {
  const n = years * 12;
  const r = annualRatePct / 100 / 12;
  if (r <= 0.00001) return principal / n;
  return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export const BankingGlossarySimulatorsView: React.FC<BankingGlossarySimulatorsViewProps> = ({
  initialQuery = '',
  onOpenTopicInPanorama,
}) => {
  const [simMode, setSimMode] = useState<SimulatorMode>('bond');
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<BankingGlossaryTerm['category'] | 'Todas'>('Todas');

  // Simulator 1: Bond Price vs Yield
  const [bondCoupon, setBondCoupon] = useState(3.0);
  const [bondYtm, setBondYtm] = useState(4.0);
  const [bondYears, setBondYears] = useState(10);

  // Simulator 2: Credit Payment & Bank NIM
  const [loanAmount, setLoanAmount] = useState(200000);
  const [euribor, setEuribor] = useState(3.0);
  const [spread, setSpread] = useState(0.85);
  const [depositRate, setDepositRate] = useState(1.25);

  // Simulator 3: Bank CET1 & Shock Buffer
  const [rwaBillions, setRwaBillions] = useState(25);
  const [cet1Billions, setCet1Billions] = useState(3.75);
  const [lossShockPct, setLossShockPct] = useState(2.5);

  // Derived Simulator Outputs
  const bondPrice = useMemo(
    () => computeBondPrice(1000, bondCoupon, bondYtm, bondYears),
    [bondCoupon, bondYtm, bondYears]
  );
  const bondDeltaPct = ((bondPrice - 1000) / 1000) * 100;
  const approxModDuration = useMemo(() => {
    const pUp = computeBondPrice(1000, bondCoupon, bondYtm + 0.5, bondYears);
    const pDown = computeBondPrice(1000, bondCoupon, Math.max(0.1, bondYtm - 0.5), bondYears);
    return ((pDown - pUp) / bondPrice) * 100;
  }, [bondCoupon, bondYtm, bondYears, bondPrice]);

  const tan = euribor + spread;
  const monthlyPayment = useMemo(() => computeMonthlyPayment(loanAmount, tan, 30), [loanAmount, tan]);
  const totalPaid = monthlyPayment * 360;
  const bankNim = tan - depositRate;

  const cet1Before = (cet1Billions / rwaBillions) * 100;
  const shockLossBillions = (rwaBillions * lossShockPct) / 100;
  const cet1AfterCapital = Math.max(0, cet1Billions - shockLossBillions);
  const cet1After = (cet1AfterCapital / rwaBillions) * 100;

  const filteredTerms = useMemo(() => {
    const q = normalizeText(query);
    return BANKING_GLOSSARY.filter((item) => {
      if (category !== 'Todas' && item.category !== category) return false;
      if (!q) return true;
      return normalizeText(
        `${item.term} ${item.fullName} ${item.quickDefinition} ${item.practicalExample} ${item.category}`
      ).includes(q);
    });
  }, [query, category]);

  return (
    <div className="flex-1 overflow-y-auto banking-ledger-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-8">
        {/* Header */}
        <div className="pb-5 border-b border-[#0B1F1A]/[0.1] space-y-2">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#0F4C3A] flex items-center gap-2">
            <Calculator className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>Laboratório Numérico &amp; Glossário Institucional</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] text-[#10201B] font-normal">
            Sentir a matemática financeira{' '}
            <span className="italic text-[#0F4C3A]">e dominar todos os rácios.</span>
          </h1>
          <p className="text-[13.5px] text-[#4C5B55] max-w-2xl leading-relaxed">
            Testa 3 mecanismos essenciais em tempo real com sliders (obrigações, margem bancária e
            solvência CET1) e consulta o glossário de {BANKING_GLOSSARY.length} termos e fórmulas.
          </p>
        </div>

        {/* INTERACTIVE FINANCIAL MECHANICS SIMULATOR PLATE */}
        <section className="rounded-[24px] bg-[#0B1F1A] text-[#F6F3EC] overflow-hidden shadow-[0_20px_50px_-24px_rgba(11,31,26,0.5)]">
          {/* Simulator Tabs */}
          <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#D4B475]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Simuladores de Intuição Financeira</span>
            </div>
            <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/[0.08] overflow-x-auto no-scrollbar">
              {[
                { id: 'bond' as SimulatorMode, label: 'Obrigações: Yield vs Preço' },
                { id: 'mortgage' as SimulatorMode, label: 'Crédito & Margem (NIM)' },
                { id: 'cet1' as SimulatorMode, label: 'Capital CET1 & Stress' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSimMode(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium shrink-0 cursor-pointer transition-all ${
                    simMode === s.id
                      ? 'bg-[#D4B475] text-[#0B1F1A] font-semibold'
                      : 'text-[#B8C7C1] hover:text-[#F6F3EC]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Simulator 1: Bond Price vs Yield */}
          {simMode === 'bond' && (
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl font-normal text-[#F6F3EC]">
                    A Balança das Obrigações (Valor Nominal €1.000)
                  </h2>
                  <p className="text-xs text-[#9CB5AC]">
                    Desliza a Yield de Mercado para cima ou para baixo e observa como o preço cai
                    muito mais em obrigações com maturidades longas (Duration alta).
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Cupão Anual Fixo da Obrigação</span>
                      <span className="font-mono text-[#D4B475] tabular-nums">{bondCoupon.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="7"
                      step="0.25"
                      value={bondCoupon}
                      onChange={(e) => setBondCoupon(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Yield de Mercado Atual (YTM)</span>
                      <span className="font-mono text-[#F6F3EC] font-semibold tabular-nums">{bondYtm.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="8"
                      step="0.25"
                      value={bondYtm}
                      onChange={(e) => setBondYtm(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Maturidade (Anos até Vencimento)</span>
                      <span className="font-mono text-[#D4B475] tabular-nums">{bondYears} anos</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      step="1"
                      value={bondYears}
                      onChange={(e) => setBondYears(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/[0.05] border border-white/[0.1] p-5 space-y-4">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#9CB5AC]">
                    Preço no Mercado Secundário
                  </span>
                  <span
                    className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums ${
                      bondDeltaPct >= 0 ? 'text-[#5EEAD4]' : 'text-[#FCA5A5]'
                    }`}
                  >
                    €{bondPrice.toFixed(0)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-black/20">
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">Vs Par (€1.000)</div>
                    <div
                      className={`font-mono text-base font-semibold tabular-nums mt-0.5 ${
                        bondDeltaPct >= 0 ? 'text-[#5EEAD4]' : 'text-[#FCA5A5]'
                      }`}
                    >
                      {bondDeltaPct >= 0 ? '+' : ''}
                      {bondDeltaPct.toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/20">
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">Sensibilidade (+1% YTM)</div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#D4B475] mt-0.5">
                      ≈ −{approxModDuration.toFixed(1)}%
                    </div>
                  </div>
                </div>

                <p className="text-[11.5px] text-[#B8C7C1] leading-relaxed">
                  {bondYtm > bondCoupon
                    ? 'Yield acima do cupão → negocia a DESCONTO (abaixo de €1.000) para compensar o comprador.'
                    : bondYtm < bondCoupon
                    ? 'Yield abaixo do cupão → negocia a PRÉMIO (acima de €1.000) porque paga cupão generoso.'
                    : 'Yield igual ao cupão → negocia exatamente AO PAR (€1.000).'}
                </p>
              </div>
            </div>
          )}

          {/* Simulator 2: Mortgage & Bank NIM */}
          {simMode === 'mortgage' && (
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl font-normal text-[#F6F3EC]">
                    Crédito Habitação (30 Anos) vs Margem do Banco (NIM)
                  </h2>
                  <p className="text-xs text-[#9CB5AC]">
                    Vê os dois lados do mesmo contrato: o impacto na prestação do cliente e a margem
                    financeira gerada pelo banco face à remuneração dos depósitos.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Montante do Crédito</span>
                      <span className="font-mono text-[#D4B475] tabular-nums">€{(loanAmount / 1000).toFixed(0)}k</span>
                    </div>
                    <input
                      type="range"
                      min="80000"
                      max="500000"
                      step="10000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Euribor (Indexante)</span>
                      <span className="font-mono text-[#F6F3EC] tabular-nums">{euribor.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="6"
                      step="0.25"
                      value={euribor}
                      onChange={(e) => setEuribor(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Spread Contratual</span>
                      <span className="font-mono text-[#D4B475] tabular-nums">{spread.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2.5"
                      step="0.05"
                      value={spread}
                      onChange={(e) => setSpread(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Taxa Média Paga em Depósitos</span>
                      <span className="font-mono text-[#9CB5AC] tabular-nums">{depositRate.toFixed(2)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="4"
                      step="0.25"
                      value={depositRate}
                      onChange={(e) => setDepositRate(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/[0.05] border border-white/[0.1] p-5 space-y-3.5">
                <div className="flex items-baseline justify-between pb-3 border-b border-white/10">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#9CB5AC]">
                    Prestação Mensal (TAN {tan.toFixed(2)}%)
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#F6F3EC]">
                    €{monthlyPayment.toFixed(0)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-black/20">
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">Total Juros (30A)</div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#FCA5A5] mt-0.5">
                      €{((totalPaid - loanAmount) / 1000).toFixed(0)}k
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/20">
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">Margem Banco (NIM)</div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#5EEAD4] mt-0.5">
                      +{bankNim.toFixed(2)}%
                    </div>
                  </div>
                </div>
                <p className="text-[11.5px] text-[#B8C7C1] leading-relaxed">
                  Se a Euribor sobe e o banco mantém a taxa de depósitos baixa (deposit beta reduzido),
                  a prestação do cliente sobe e a margem bruta do banco expande simultaneamente.
                </p>
              </div>
            </div>
          )}

          {/* Simulator 3: CET1 Solvency & Shock */}
          {simMode === 'cet1' && (
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl font-normal text-[#F6F3EC]">
                    Teste de Stress de Capital (CET1 · Basileia III)
                  </h2>
                  <p className="text-xs text-[#9CB5AC]">
                    Simula uma recessão súbita sobre os Ativos Ponderados pelo Risco (RWA) e verifica
                    se o capital CET1 absorve o choque acima dos buffers regulatórios (~10,5%).
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">RWA (Ativos Ponderados pelo Risco)</span>
                      <span className="font-mono text-[#D4B475] tabular-nums">€{rwaBillions.toFixed(0)}B</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="80"
                      step="5"
                      value={rwaBillions}
                      onChange={(e) => setRwaBillions(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Capital Próprio CET1 Inicial</span>
                      <span className="font-mono text-[#F6F3EC] tabular-nums">€{cet1Billions.toFixed(2)}B</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="14"
                      step="0.25"
                      value={cet1Billions}
                      onChange={(e) => setCet1Billions(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#C5D1CC]">Choque de Perdas em Crédito / Obrigações (% RWA)</span>
                      <span className="font-mono text-[#FCA5A5] tabular-nums">−{lossShockPct.toFixed(1)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      step="0.5"
                      value={lossShockPct}
                      onChange={(e) => setLossShockPct(Number(e.target.value))}
                      className="w-full accent-[#D4B475] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/[0.05] border border-white/[0.1] p-5 space-y-3.5">
                <div className="grid grid-cols-2 gap-3 text-xs pb-3 border-b border-white/10">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">CET1 Antes</div>
                    <div className="font-mono text-2xl font-semibold tabular-nums text-[#F6F3EC]">
                      {cet1Before.toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9CB5AC]">CET1 Pós-Choque</div>
                    <div
                      className={`font-mono text-2xl font-semibold tabular-nums ${
                        cet1After >= 10.5
                          ? 'text-[#5EEAD4]'
                          : cet1After >= 4.5
                          ? 'text-[#D4B475]'
                          : 'text-[#FCA5A5]'
                      }`}
                    >
                      {cet1After.toFixed(1)}%
                    </div>
                  </div>
                </div>

                {/* Status Bar */}
                <div className="space-y-1.5">
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, (cet1After / 20) * 100)}%`,
                        backgroundColor:
                          cet1After >= 10.5 ? '#5EEAD4' : cet1After >= 4.5 ? '#D4B475' : '#FCA5A5',
                      }}
                    />
                  </div>
                  <p className="text-[11.5px] text-[#C5D1CC] leading-relaxed">
                    {cet1After >= 10.5
                      ? 'Banco resiliente: absorve o choque de €' +
                        shockLossBillions.toFixed(2) +
                        'B mantendo-se acima dos requisitos combinados (~10,5%).'
                      : cet1After >= 4.5
                      ? 'Zona de alerta (abaixo dos buffers): supervisor restringe dividendos/bónus e exige plano de recapitalização.'
                      : 'Insolvência regulatória (<4,5% mínimo base): dispara conversão de AT1 / resolução (Bail-in).'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* GLOSSARY & RATIOS LEDGER */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-[#0F4C3A]" />
              <h2 className="font-editorial text-2xl text-[#10201B] font-normal">
                Glossário &amp; Rácios ({filteredTerms.length})
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#74827C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrar sigla ou rácio (CET1, YTM, NIM)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#0B1F1A]/[0.12] focus:border-[#0F4C3A] text-xs text-[#10201B] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#74827C] hover:text-[#10201B] cursor-pointer"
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
                className={`text-xs font-medium px-3 py-1.5 rounded-lg border shrink-0 cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A]'
                    : 'bg-white hover:bg-[#FDFCF9] text-[#4C5B55] border-[#0B1F1A]/[0.1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTerms.map((item) => {
              const pillar = findBankingPillar(item.pillarId);
              return (
                <div
                  key={item.id}
                  className="bg-[#FDFCF9] hover:bg-white rounded-2xl border border-[#0B1F1A]/[0.1] p-5 flex flex-col justify-between gap-3.5 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#0B1F1A] text-[#D4B475]">
                        {item.term}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#74827C]">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-[11.5px] font-medium text-[#0F4C3A]">{item.fullName}</div>
                    <p className="text-[12.5px] text-[#283631] leading-[1.6]">
                      {item.quickDefinition}
                    </p>
                    {item.formula && (
                      <div className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-[#0B1F1A]/[0.05] text-[#10201B] border border-[#0B1F1A]/[0.08]">
                        {item.formula}
                      </div>
                    )}
                    <p className="text-[11.5px] text-[#4C5B55] leading-relaxed italic">
                      Ex: {item.practicalExample}
                    </p>
                  </div>

                  {pillar && (
                    <button
                      type="button"
                      onClick={() => onOpenTopicInPanorama(item.pillarId, item.topicId)}
                      className="pt-2.5 border-t border-[#0B1F1A]/[0.07] flex items-center justify-between text-[11px] font-semibold text-[#0F4C3A] hover:text-[#0B1F1A] cursor-pointer"
                    >
                      <span>
                        Ver em {pillar.roman}. {pillar.shortName}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
