import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  Calculator,
  Clock,
  Cpu,
  FlaskConical,
  HelpCircle,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ALL_CONCEPTS, knowledgeGraph } from '../../data';
import { getConceptProductionData } from '../../data/productionEnrichment';
import { normalizeText } from '../../engine/graphEngine';
import type { Concept } from '../../types/schema';
import { RichText } from '../common/RichText';
import { RealWorldTestsPanel } from './RealWorldTestsPanel';
import { SolutionSandboxLab } from './SolutionSandboxLab';

interface EngineeringLabViewProps {
  onOpenConceptDeepDive: (concept: Concept) => void;
}

type LabWorkspaceSection = 'sandbox' | 'tests' | 'calculators' | 'manual';
type LabTool = 'sla' | 'capacity' | 'latencies';
type ManualTab = 'failures' | 'questions';

const LATENCY_BENCHMARKS = [
  { label: 'L1 CPU Cache Reference', rawNs: 1, display: '1 ns', humanScale: '1 segundo', category: 'Silício' },
  { label: 'Leitura Memória RAM', rawNs: 100, display: '100 ns', humanScale: '1,7 minutos', category: 'Silício' },
  { label: 'Leitura NVMe SSD (4 KB)', rawNs: 100_000, display: '100 µs', humanScale: '1,2 dias', category: 'Storage' },
  { label: 'Redis GET (mesma AZ)', rawNs: 500_000, display: '0,5 ms', humanScale: '5,8 dias', category: 'Rede / Cache' },
  { label: 'PostgreSQL Index Scan (RAM)', rawNs: 2_000_000, display: '2 ms', humanScale: '23 dias', category: 'Base de Dados' },
  { label: 'TLS 1.3 Handshake (1 RTT)', rawNs: 30_000_000, display: '30 ms', humanScale: '11 meses', category: 'Rede / Seg.' },
  { label: 'Round-Trip Lisboa ↔ Virgínia (EUA)', rawNs: 100_000_000, display: '100 ms', humanScale: '3,2 anos', category: 'Rede Global' },
  { label: 'LLM First Token (TTFT)', rawNs: 500_000_000, display: '500 ms', humanScale: '16 anos', category: 'IA / GenAI' },
  { label: 'Full Table Scan (40M linhas sem índice)', rawNs: 4_000_000_000, display: '4.000 ms (4 s)', humanScale: '127 anos!', category: 'Anti-Padrão' },
];

function formatDurationMinutes(minutes: number): string {
  if (minutes < 1) {
    return `${(minutes * 60).toFixed(1)} seg`;
  }
  if (minutes < 60) {
    return `${minutes.toFixed(1)} min`;
  }
  const hours = minutes / 60;
  if (hours < 24) {
    return `${hours.toFixed(1)} horas`;
  }
  return `${(hours / 24).toFixed(1)} dias`;
}

export const EngineeringLabView: React.FC<EngineeringLabViewProps> = ({
  onOpenConceptDeepDive,
}) => {
  const [activeSection, setActiveSection] = useState<LabWorkspaceSection>('sandbox');
  const [labTool, setLabTool] = useState<LabTool>('sla');
  const [manualTab, setManualTab] = useState<ManualTab>('failures');
  const [query, setQuery] = useState('');
  const [qLevelFilter, setQLevelFilter] = useState<'Todos' | 'Júnior' | 'Sénior' | 'Staff'>('Todos');

  // Tool 1: Composite SLA & Error Budget
  const [serviceSlaPct, setServiceSlaPct] = useState<number>(99.9);
  const [seriesCount, setSeriesCount] = useState<number>(5);
  const [parallelRedundancy, setParallelRedundancy] = useState<boolean>(false);

  // Tool 2: Back-of-the-Envelope System Design
  const [dauMillions, setDauMillions] = useState<number>(2);
  const [reqPerUserDay, setReqPerUserDay] = useState<number>(40);
  const [peakFactor, setPeakFactor] = useState<number>(4);
  const [payloadKb, setPayloadKb] = useState<number>(8);
  const [retentionYears, setRetentionYears] = useState<number>(3);
  const [replicationFactor, setReplicationFactor] = useState<number>(3);

  // SLA Derived Math
  const singleProb = serviceSlaPct / 100;
  const effectiveNodeProb = parallelRedundancy
    ? 1 - Math.pow(1 - singleProb, 2)
    : singleProb;
  const compositeSlaPct = Math.pow(effectiveNodeProb, seriesCount) * 100;
  const monthlyDowntimeMin = ((100 - compositeSlaPct) / 100) * 43_800;
  const yearlyDowntimeMin = ((100 - compositeSlaPct) / 100) * 525_600;

  // Capacity Derived Math
  const totalDailyReqs = dauMillions * 1_000_000 * reqPerUserDay;
  const avgQps = totalDailyReqs / 86_400;
  const peakQps = avgQps * peakFactor;
  const peakBandwidthMBs = (peakQps * payloadKb) / 1024;
  // Assume 10% of requests are persistent writes
  const dailyWriteGB = (totalDailyReqs * 0.1 * payloadKb) / (1024 * 1024);
  const totalStorageTB = (dailyWriteGB * 365 * retentionYears * replicationFactor) / 1024;
  // 80/20 rule: 20% of daily read data hot in RAM
  const hotCacheGB = Math.max(1, (dailyWriteGB * 2) * 0.2);

  // Aggregated Production Survival Entries across all 129 concepts
  const allFailureEntries = useMemo(() => {
    const items: {
      concept: Concept;
      symptom: string;
      rootCause: string;
      mitigation: string;
    }[] = [];
    for (const c of ALL_CONCEPTS) {
      const { failureModes } = getConceptProductionData(c);
      for (const fm of failureModes) {
        items.push({ concept: c, ...fm });
      }
    }
    return items;
  }, []);

  const allQuestionEntries = useMemo(() => {
    const items: {
      concept: Concept;
      question: string;
      level: 'Júnior' | 'Sénior' | 'Staff';
      answer: string;
    }[] = [];
    for (const c of ALL_CONCEPTS) {
      const { deepQuestions } = getConceptProductionData(c);
      for (const dq of deepQuestions) {
        items.push({ concept: c, ...dq });
      }
    }
    return items;
  }, []);

  const filteredFailures = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return allFailureEntries;
    return allFailureEntries.filter((f) =>
      normalizeText(
        `${f.concept.name} ${f.symptom} ${f.rootCause} ${f.mitigation} ${f.concept.tags.join(' ')}`
      ).includes(q)
    );
  }, [allFailureEntries, query]);

  const filteredQuestions = useMemo(() => {
    const q = normalizeText(query);
    return allQuestionEntries.filter((item) => {
      if (qLevelFilter !== 'Todos' && item.level !== qLevelFilter) return false;
      if (!q) return true;
      return normalizeText(
        `${item.concept.name} ${item.question} ${item.answer} ${item.concept.tags.join(' ')}`
      ).includes(q);
    });
  }, [allQuestionEntries, query, qLevelFilter]);

  return (
    <div className="flex-1 overflow-y-auto bg-[#FAFAF8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-8">
        {/* Editorial Header */}
        <div className="pb-5 border-b border-black/[0.09] space-y-4">
          <div className="space-y-2">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#7D5B1C] flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Laboratório de Engenharia · Sandbox, Revisões Staff &amp; Produção</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] text-[#111110] font-normal">
              Testar soluções reais{' '}
              <span className="italic text-[#4A4944]">antes de irem a produção.</span>
            </h1>
            <p className="text-[13.5px] text-[#63625C] max-w-2xl leading-relaxed">
              Constrói e stress-testa arquiteturas no Sandbox, guarda pareceres para revisão, resolve
              casos de mundo real, dimensiona sistemas e consulta falhas reais de produção.
            </p>
          </div>

          {/* 4-Tab Lab Workspace Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {[
              { id: 'sandbox' as LabWorkspaceSection, label: 'Sandbox de Soluções', badge: 'Review Staff', icon: FlaskConical },
              { id: 'tests' as LabWorkspaceSection, label: 'Testes de Mundo Real', badge: '6 Casos', icon: Award },
              { id: 'calculators' as LabWorkspaceSection, label: 'Calculadoras & Escalas', badge: 'SLA / QPS', icon: Calculator },
              { id: 'manual' as LabWorkspaceSection, label: 'Manual de Produção', badge: `${allFailureEntries.length} Falhas`, icon: AlertTriangle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isAct = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isAct
                      ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                      : 'bg-white text-[#4A4944] border-black/[0.09] hover:border-black/[0.25]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isAct ? 'text-[#C9A86A]' : 'text-[#8C8A82]'}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isAct ? 'bg-white/15 text-[#C9A86A]' : 'bg-[#FAFAF8] text-[#63625C]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 1: INTERACTIVE ARCHITECTURE SOLUTION SANDBOX & REVIEW */}
        {activeSection === 'sandbox' && (
          <div className="atlas-lens-enter">
            <SolutionSandboxLab />
          </div>
        )}

        {/* SECTION 2: SERIOUS REAL-WORLD SOLUTION TESTS */}
        {activeSection === 'tests' && (
          <div className="atlas-lens-enter">
            <RealWorldTestsPanel />
          </div>
        )}

        {/* SECTION 3: INTERACTIVE ENGINEERING CALCULATORS PLATE */}
        {activeSection === 'calculators' && (
        <section className="atlas-lens-enter rounded-[24px] bg-[#121211] text-[#FAFAF8] overflow-hidden shadow-[0_20px_54px_-24px_rgba(17,17,16,0.5)]">
          {/* Switcher */}
          <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#C9A86A]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Calculadoras &amp; Ordens de Grandeza</span>
            </div>
            <div className="flex items-center gap-1 bg-white/[0.06] p-1 rounded-xl border border-white/[0.08] overflow-x-auto no-scrollbar">
              {[
                { id: 'sla' as LabTool, label: 'SLA Composto & Error Budget' },
                { id: 'capacity' as LabTool, label: 'System Design (QPS & Storage)' },
                { id: 'latencies' as LabTool, label: 'Escala de Latências' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLabTool(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium shrink-0 cursor-pointer transition-all ${
                    labTool === t.id
                      ? 'bg-[#C9A86A] text-[#111110] font-semibold'
                      : 'text-[#B8B5AC] hover:text-[#FAFAF8]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* TOOL 1: COMPOSITE SLA & ERROR BUDGET */}
          {labTool === 'sla' && (
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl font-normal text-[#FAFAF8]">
                    Porque N dependências em série derrubam o teu SLA
                  </h2>
                  <p className="text-xs text-[#9E9C94]">
                    Se um pedido síncrono passa por N serviços em cadeia, a disponibilidade real
                    multiplica-se (<code className="text-[#C9A86A]">SLA^N</code>). Ativa redundância
                    paralela para ver o efeito da alta disponibilidade.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="text-xs text-[#D4D1C7]">SLA Individual de Cada Componente</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[99.0, 99.5, 99.9, 99.95, 99.99].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setServiceSlaPct(v)}
                          className={`px-3 py-1.5 rounded-lg font-mono text-xs border cursor-pointer transition-colors ${
                            serviceSlaPct === v
                              ? 'bg-[#FAFAF8] text-[#111110] border-[#FAFAF8] font-semibold'
                              : 'bg-white/[0.04] text-[#B8B5AC] border-white/10 hover:border-white/25'
                          }`}
                        >
                          {v}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Nº de Dependências Síncronas em Série</span>
                      <span className="font-mono text-[#C9A86A] tabular-nums">
                        {seriesCount} componentes
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="12"
                      step="1"
                      value={seriesCount}
                      onChange={(e) => setSeriesCount(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="inline-flex items-center gap-2.5 text-xs text-[#D4D1C7] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={parallelRedundancy}
                      onChange={(e) => setParallelRedundancy(e.target.checked)}
                      className="w-4 h-4 accent-[#C9A86A] rounded cursor-pointer"
                    />
                    <span>
                      Ativar Redundância Paralela Ativa-Ativa em cada camada (
                      <code className="font-mono text-[#C9A86A]">1 − (1−p)²</code>)
                    </span>
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] border border-white/[0.09] p-5 space-y-4">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#9E9C94]">
                    SLA Composto Real
                  </span>
                  <span
                    className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums ${
                      compositeSlaPct >= 99.9
                        ? 'text-emerald-300'
                        : compositeSlaPct >= 99.5
                        ? 'text-[#C9A86A]'
                        : 'text-rose-300'
                    }`}
                  >
                    {compositeSlaPct.toFixed(compositeSlaPct > 99.99 ? 4 : 3)}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">
                      Error Budget / Mês
                    </div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#FAFAF8] mt-0.5">
                      {formatDurationMinutes(monthlyDowntimeMin)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">
                      Downtime / Ano
                    </div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#C9A86A] mt-0.5">
                      {formatDurationMinutes(yearlyDowntimeMin)}
                    </div>
                  </div>
                </div>

                <p className="text-[11.5px] text-[#B8B5AC] leading-relaxed">
                  {parallelRedundancy
                    ? 'A redundância paralela eleva drasticamente a disponibilidade, mas atenção a falhas correlacionadas (ex: mesma região Cloud ou bug de código comum).'
                    : 'Para proteger o SLA sem pagar 10× em infra, desacopla chamadas não-críticas com filas assíncronas/eventos e degradação graciosa.'}
                </p>
              </div>
            </div>
          )}

          {/* TOOL 2: BACK-OF-THE-ENVELOPE SYSTEM DESIGN ESTIMATOR */}
          {labTool === 'capacity' && (
            <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl font-normal text-[#FAFAF8]">
                    Estimador Back-of-the-Envelope (System Design)
                  </h2>
                  <p className="text-xs text-[#9E9C94]">
                    Dimensiona rapidamente QPS, largura de banda, armazenamento (com replicação) e
                    cache RAM para desenhos de arquitetura e entrevistas Staff.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Utilizadores Ativos / Dia (DAU)</span>
                      <span className="font-mono text-[#C9A86A] tabular-nums">{dauMillions}M</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="50"
                      step="0.5"
                      value={dauMillions}
                      onChange={(e) => setDauMillions(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Pedidos / Utilizador / Dia</span>
                      <span className="font-mono text-[#FAFAF8] tabular-nums">{reqPerUserDay}</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="200"
                      step="5"
                      value={reqPerUserDay}
                      onChange={(e) => setReqPerUserDay(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Multiplicador de Pico</span>
                      <span className="font-mono text-[#C9A86A] tabular-nums">{peakFactor}×</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="10"
                      step="1"
                      value={peakFactor}
                      onChange={(e) => setPeakFactor(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Payload Médio (KB)</span>
                      <span className="font-mono text-[#FAFAF8] tabular-nums">{payloadKb} KB</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      value={payloadKb}
                      onChange={(e) => setPayloadKb(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Retenção (Anos)</span>
                      <span className="font-mono text-[#C9A86A] tabular-nums">{retentionYears} anos</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="7"
                      step="1"
                      value={retentionYears}
                      onChange={(e) => setRetentionYears(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#D4D1C7]">Fator de Replicação</span>
                      <span className="font-mono text-[#FAFAF8] tabular-nums">{replicationFactor}×</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="1"
                      value={replicationFactor}
                      onChange={(e) => setReplicationFactor(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] border border-white/[0.09] p-5 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">QPS Médio</div>
                    <div className="font-mono text-lg font-semibold tabular-nums text-[#FAFAF8]">
                      {avgQps >= 1000 ? `${(avgQps / 1000).toFixed(1)}k` : Math.round(avgQps)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">QPS Pico ({peakFactor}×)</div>
                    <div className="font-mono text-lg font-semibold tabular-nums text-[#C9A86A]">
                      {peakQps >= 1000 ? `${(peakQps / 1000).toFixed(1)}k` : Math.round(peakQps)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">Largura Banda Pico</div>
                    <div className="font-mono text-base font-semibold tabular-nums text-emerald-300">
                      {peakBandwidthMBs.toFixed(1)} MB/s
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/30">
                    <div className="text-[10px] font-mono uppercase text-[#9E9C94]">
                      Storage ({retentionYears}A · {replicationFactor}×)
                    </div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#FAFAF8]">
                      {totalStorageTB.toFixed(1)} TB
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-[11.5px] text-[#C9C6BC] flex items-center justify-between gap-2">
                  <span>Cache Hot (Regra 80/20 estimada):</span>
                  <span className="font-mono font-semibold text-[#C9A86A]">
                    ~{hotCacheGB.toFixed(0)} GB RAM
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TOOL 3: VISUAL LATENCY ORDERS OF MAGNITUDE */}
          {labTool === 'latencies' && (
            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-2xl font-normal text-[#FAFAF8]">
                    Escala de Latências que Todo o Engenheiro Deve Sentir
                  </h2>
                  <p className="text-xs text-[#9E9C94] mt-0.5">
                    Escala logarítmica real + analogia humana: se <strong>1 nanosegundo = 1 segundo</strong>,
                    quanto dura cada operação?
                  </p>
                </div>
                <span className="text-[10.5px] font-mono text-[#C9A86A] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> 10 ordens de grandeza
                </span>
              </div>

              <div className="space-y-2">
                {LATENCY_BENCHMARKS.map((item) => {
                  const pct = Math.max(4, Math.min(100, (Math.log10(item.rawNs + 1) / 9.7) * 100));
                  return (
                    <div
                      key={item.label}
                      className="grid grid-cols-12 items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs"
                    >
                      <div className="col-span-12 sm:col-span-4 min-w-0">
                        <div className="font-medium text-[#FAFAF8] truncate">{item.label}</div>
                        <div className="text-[10px] font-mono text-[#8E8C84]">{item.category}</div>
                      </div>
                      <div className="col-span-7 sm:col-span-5">
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              backgroundColor:
                                item.rawNs >= 500_000_000
                                  ? '#FCA5A5'
                                  : item.rawNs >= 2_000_000
                                  ? '#C9A86A'
                                  : '#6EE7B7',
                            }}
                          />
                        </div>
                      </div>
                      <div className="col-span-5 sm:col-span-3 text-right">
                        <div className="font-mono font-semibold tabular-nums text-[#FAFAF8]">
                          {item.display}
                        </div>
                        <div className="text-[10px] font-mono text-[#C9A86A]">
                          ≈ {item.humanScale}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
        )}

        {/* SECTION 4: PRODUCTION SURVIVAL MANUAL: FAILURE MODES & SENIORITY Q&A */}
        {activeSection === 'manual' && (
        <section className="atlas-lens-enter space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-black/[0.08]">
            <div className="space-y-1">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Manual de Sobrevivência em Produção
              </div>
              <h2 className="font-editorial text-2xl sm:text-[30px] text-[#111110] font-normal">
                Como as arquiteturas partem &amp; Dúvidas por Senioridade
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="inline-flex bg-black/[0.04] p-1 rounded-xl border border-black/[0.07] shrink-0">
                <button
                  type="button"
                  onClick={() => setManualTab('failures')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                    manualTab === 'failures'
                      ? 'bg-[#121211] text-[#FAFAF8]'
                      : 'text-[#63625C] hover:text-[#111110]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Failure Modes ({allFailureEntries.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setManualTab('questions')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all ${
                    manualTab === 'questions'
                      ? 'bg-[#121211] text-[#FAFAF8]'
                      : 'text-[#63625C] hover:text-[#111110]'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
                  <span>Dúvidas ({allQuestionEntries.length})</span>
                </button>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#8C8A82] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filtrar (OOM, Kafka, 502)..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-black/[0.1] text-xs text-[#111110] outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8A82] hover:text-[#111110] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {manualTab === 'failures' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFailures.map((fm, idx) => {
                const domain = knowledgeGraph.getDomain(fm.concept.domainId);
                return (
                  <div
                    key={`${fm.concept.id}-${idx}`}
                    className="bg-white rounded-2xl border border-black/[0.09] p-5 flex flex-col justify-between gap-3.5 hover:border-rose-300 transition-all"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/80">
                          {fm.concept.shortName}
                        </span>
                        {domain && (
                          <span className="text-[10px] font-mono text-[#8C8A82]">
                            {domain.shortName}
                          </span>
                        )}
                      </div>
                      <h3 className="text-[14px] font-semibold text-[#111110] leading-snug">
                        <RichText text={fm.symptom} />
                      </h3>
                      <div className="text-xs text-[#4A4944] leading-relaxed">
                        <strong className="text-rose-800">Causa Raiz:</strong>{' '}
                        <RichText text={fm.rootCause} />
                      </div>
                      <div className="text-xs text-[#1F3A32] bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-3 leading-relaxed">
                        <strong className="text-emerald-900">Mitigação:</strong>{' '}
                        <RichText text={fm.mitigation} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenConceptDeepDive(fm.concept)}
                      className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between text-xs font-medium text-[#111110] hover:text-[#7D5B1C] cursor-pointer"
                    >
                      <span>Abrir Raio-X &amp; Detalhe de {fm.concept.shortName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                {(['Todos', 'Júnior', 'Sénior', 'Staff'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setQLevelFilter(lvl)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                      qLevelFilter === lvl
                        ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                        : 'bg-white text-[#63625C] border-black/[0.09] hover:text-[#111110]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredQuestions.map((dq, idx) => (
                  <div
                    key={`${dq.concept.id}-q-${idx}`}
                    className="bg-white rounded-2xl border border-black/[0.09] p-5 flex flex-col justify-between gap-3.5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[9.5px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                            dq.level === 'Staff'
                              ? 'bg-[#121211] text-[#C9A86A] border-[#121211]'
                              : dq.level === 'Sénior'
                              ? 'bg-amber-50 text-amber-900 border-amber-200'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          }`}
                        >
                          Nível {dq.level}
                        </span>
                        <span className="text-[10.5px] font-mono text-[#63625C]">
                          {dq.concept.shortName}
                        </span>
                      </div>
                      <h3 className="text-[14.5px] font-semibold text-[#111110] leading-snug">
                        <RichText text={dq.question} />
                      </h3>
                      <div className="text-xs text-[#3F3E3A] leading-[1.68]">
                        <RichText text={dq.answer} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenConceptDeepDive(dq.concept)}
                      className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between text-xs font-medium text-[#111110] hover:text-[#7D5B1C] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calculator className="w-3.5 h-3.5 text-[#C9A86A]" />
                        Explorar {dq.concept.shortName}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
        )}
      </div>
    </div>
  );
};
