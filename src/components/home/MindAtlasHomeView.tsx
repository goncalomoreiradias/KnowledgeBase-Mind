import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, RELATIONS, SUBMAPS, USE_CASES } from '../../data';
import { BANKING_STATS } from '../../data/banking';
import { useLearningState } from '../../hooks/useLearningState';
import { BankingHomeArtwork } from '../banking/BankingEcosystemDiagram';
import type { BankingTab } from '../banking/BankingWorkspaceView';

export type TopicDestinationTab = 'maps' | 'explorer' | 'acronyms' | 'usecases' | 'lab' | 'memory';

interface MindAtlasHomeViewProps {
  onEnterITTopic: (tab?: TopicDestinationTab, submapId?: string) => void;
  onEnterBankingTopic: (tab?: BankingTab) => void;
  onQuickSearch: (query: string) => void;
  onOpenRoadmap: () => void;
}

const QUICK_SEARCH_PROMPTS = [
  'Bases de dados',
  'Integração EIP',
  'Mainframe',
  'Model Armor',
  'GKE / AKS',
];

const CURATED_PATHWAYS = [
  {
    index: '01',
    submapId: 'eip-integration',
    category: 'INTEGRAÇÃO',
    title: 'Padrões de Integração de Sistemas (EIP)',
    desc: 'REST/gRPC, Circuit Breaker, Filas MQ vs Kafka, Saga/Outbox, MFT/EDI e iPaaS.',
  },
  {
    index: '02',
    submapId: 'sa-acronyms-core',
    category: 'SOLUTION ARCHITECT',
    title: 'Kit Essencial de Solution Architect',
    desc: 'SLA/RTO/RPO, NFR/ADR, FinOps/TCO, AWS/GCP/Azure, VPC/DMZ e conformidade DORA.',
  },
  {
    index: '03',
    submapId: 'packet-journey',
    category: 'INFRA & REDE',
    title: 'A Jornada Completa de um Pedido',
    desc: 'Do clique no browser até DNS, TLS, WAF, Model Armor, Contentor e Base de Dados.',
  },
  {
    index: '04',
    submapId: 'databases-tree',
    category: 'DADOS',
    title: 'Árvore de Bases de Dados (SQL vs NoSQL)',
    desc: 'Oracle, PostgreSQL, MySQL, MongoDB, Redis, motores colunares e bases vetoriais.',
  },
  {
    index: '05',
    submapId: 'ai-ecosystem',
    category: 'INTELIGÊNCIA ARTIFICIAL',
    title: 'IA, LLMs, Open-Source & Agentes',
    desc: 'GPUs, modelos proprietários vs Llama/Mistral internos, RAG, MCP e governação.',
  },
  {
    index: '06',
    submapId: 'silicon-to-cloud',
    category: 'FUNDAÇÕES',
    title: 'Do Chip de Silício à Cloud Pública',
    desc: 'Transístores, CPU (x86/ARM), RAM/SSD, Linux, máquinas virtuais e Kubernetes.',
  },
];

const UPCOMING_EDITIONS = [
  {
    roman: 'III',
    title: 'Produto, Estratégia & Negócio',
    scope: 'Product Discovery, modelos de receita, pricing, unit economics e retenção.',
  },
  {
    roman: 'IV',
    title: 'Arquitetura Empresarial & Decisão',
    scope: 'Operating models, governação executiva, make vs buy e gestão de portefólio.',
  },
  {
    roman: 'V',
    title: 'Macroeconomia & Geopolítica Global',
    scope: 'Ciclos económicos, cadeias de valor, energia, comércio internacional e divisas.',
  },
];

/**
 * Bespoke architectural constellation artwork rendered inside the flagship obsidian folio.
 * Responds delicately to which workspace pillar is hovered.
 */
const AtlasConstellationArt: React.FC<{ activePillar: number | null }> = ({ activePillar }) => {
  const highlight = (pillarIdx: number) =>
    activePillar === null || activePillar === pillarIdx;

  return (
    <svg
      viewBox="0 0 380 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      aria-hidden="true"
    >
      {/* Precision architectural background coordinates */}
      <line x1="24" y1="42" x2="356" y2="42" stroke="rgba(250,250,248,0.05)" strokeWidth="1" />
      <line x1="24" y1="115" x2="356" y2="115" stroke="rgba(250,250,248,0.06)" strokeWidth="1" />
      <line x1="24" y1="188" x2="356" y2="188" stroke="rgba(250,250,248,0.05)" strokeWidth="1" />
      <line x1="110" y1="16" x2="110" y2="214" stroke="rgba(250,250,248,0.05)" strokeWidth="1" />
      <line x1="270" y1="16" x2="270" y2="214" stroke="rgba(250,250,248,0.05)" strokeWidth="1" />

      {/* Outer celestial compass ring */}
      <circle
        cx="190"
        cy="115"
        r="86"
        stroke="rgba(250,250,248,0.08)"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
      <ellipse
        cx="190"
        cy="115"
        rx="132"
        ry="52"
        transform="rotate(-14 190 115)"
        stroke="rgba(201,168,106,0.22)"
        strokeWidth="1"
      />

      {/* Relational Bezier Curves */}
      <path
        d="M 54 148 C 102 148, 126 115, 190 115"
        stroke={highlight(0) ? 'rgba(250,250,248,0.42)' : 'rgba(250,250,248,0.12)'}
        strokeWidth="1.2"
        className="transition-all duration-500"
      />
      <path
        d="M 190 115 C 236 115, 258 64, 316 64"
        stroke={highlight(3) ? 'rgba(201,168,106,0.72)' : 'rgba(250,250,248,0.12)'}
        strokeWidth="1.3"
        className="transition-all duration-500"
      />
      <path
        d="M 190 115 C 236 115, 264 166, 326 166"
        stroke={highlight(1) ? 'rgba(250,250,248,0.38)' : 'rgba(250,250,248,0.12)'}
        strokeWidth="1.15"
        className="transition-all duration-500"
      />
      <path
        d="M 76 62 C 128 62, 148 115, 190 115"
        stroke={highlight(2) ? 'rgba(250,250,248,0.36)' : 'rgba(250,250,248,0.12)'}
        strokeWidth="1.15"
        className="transition-all duration-500"
      />

      {/* Node: Silicon / Infra */}
      <g className="transition-opacity duration-500" opacity={highlight(0) ? 1 : 0.35}>
        <circle cx="54" cy="148" r="12" fill="rgba(250,250,248,0.04)" stroke="rgba(250,250,248,0.22)" />
        <circle cx="54" cy="148" r="3" fill="#FAFAF8" />
        <text
          x="54"
          y="174"
          textAnchor="middle"
          fill="rgba(250,250,248,0.52)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          SILÍCIO · CLOUD
        </text>
      </g>

      {/* Node: Protocols / Security */}
      <g className="transition-opacity duration-500" opacity={highlight(2) ? 1 : 0.35}>
        <circle cx="76" cy="62" r="10" fill="rgba(250,250,248,0.04)" stroke="rgba(250,250,248,0.2)" />
        <circle cx="76" cy="62" r="2.6" fill="#FAFAF8" />
        <text
          x="76"
          y="42"
          textAnchor="middle"
          fill="rgba(250,250,248,0.52)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          TLS · ZERO TRUST
        </text>
      </g>

      {/* Central Hub: Core Graph */}
      <g>
        <circle
          cx="190"
          cy="115"
          r="24"
          fill="rgba(201,168,106,0.07)"
          stroke="rgba(201,168,106,0.42)"
          strokeWidth="1"
          className="atlas-pulse-subtle"
        />
        <circle cx="190" cy="115" r="13" fill="#1A1A18" stroke="rgba(250,250,248,0.45)" strokeWidth="1.1" />
        <circle cx="190" cy="115" r="3.6" fill="#C9A86A" />
        <text
          x="190"
          y="153"
          textAnchor="middle"
          fill="rgba(250,250,248,0.78)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.14em"
        >
          GRAFO RELACIONAL
        </text>
      </g>

      {/* Node: Blueprints / EIP */}
      <g className="transition-opacity duration-500" opacity={highlight(3) ? 1 : 0.35}>
        <circle cx="316" cy="64" r="13" fill="rgba(201,168,106,0.1)" stroke="rgba(201,168,106,0.55)" />
        <circle cx="316" cy="64" r="3.2" fill="#C9A86A" />
        <text
          x="316"
          y="42"
          textAnchor="middle"
          fill="rgba(201,168,106,0.9)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          EIP · BLUEPRINTS
        </text>
      </g>

      {/* Node: Data / AI */}
      <g className="transition-opacity duration-500" opacity={highlight(1) ? 1 : 0.35}>
        <circle cx="326" cy="166" r="11" fill="rgba(250,250,248,0.04)" stroke="rgba(250,250,248,0.22)" />
        <circle cx="326" cy="166" r="2.8" fill="#FAFAF8" />
        <text
          x="326"
          y="192"
          textAnchor="middle"
          fill="rgba(250,250,248,0.52)"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          ODL · ADL · IA
        </text>
      </g>
    </svg>
  );
};

export const MindAtlasHomeView: React.FC<MindAtlasHomeViewProps> = ({
  onEnterITTopic,
  onEnterBankingTopic,
  onQuickSearch,
  onOpenRoadmap,
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);
  const [hoveredBankingPillar, setHoveredBankingPillar] = useState<number | null>(null);
  const { state: learningState } = useLearningState();

  const masteredCount = ALL_CONCEPTS.filter(
    (c) => learningState.conceptMastery[c.id] === 'mastered'
  ).length;
  const reviewCount = ALL_CONCEPTS.filter(
    (c) => learningState.conceptMastery[c.id] === 'review'
  ).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroQuery.trim()) {
      onQuickSearch(heroQuery.trim());
    } else {
      onEnterITTopic('explorer');
    }
  };

  const pillars: {
    index: string;
    label: string;
    detail: string;
    tab: TopicDestinationTab;
  }[] = [
    {
      index: '01',
      label: 'Mapas Visuais',
      detail: `${SUBMAPS.length} percursos interativos`,
      tab: 'maps',
    },
    {
      index: '02',
      label: 'Dicionário & Mind-Map',
      detail: 'Grafo dinâmico com drill-down',
      tab: 'explorer',
    },
    {
      index: '03',
      label: 'Siglas & Acrónimos',
      detail: `${ACRONYMS.length} termos para Solution Architects`,
      tab: 'acronyms',
    },
    {
      index: '04',
      label: 'Blueprints',
      detail: `${USE_CASES.length} arquiteturas reais & ADR`,
      tab: 'usecases',
    },
  ];

  const bankingPillars: {
    index: string;
    label: string;
    detail: string;
    tab: BankingTab;
  }[] = [
    {
      index: '01',
      label: 'Visão de Todo (4 Níveis)',
      detail: `${BANKING_STATS.pillars} pilares → mecanismos → detalhe`,
      tab: 'panorama',
    },
    {
      index: '02',
      label: 'Circuitos do Dinheiro',
      detail: `${BANKING_STATS.circuits} fluxos BCE, Bolsa, SEPA & Crises`,
      tab: 'fluxos',
    },
    {
      index: '03',
      label: 'Banco de Dúvidas',
      detail: `${BANKING_STATS.questions} perguntas reais respondidas`,
      tab: 'duvidas',
    },
    {
      index: '04',
      label: 'Rácios & Simuladores',
      detail: `3 laboratórios + ${BANKING_STATS.glossaryTerms} termos`,
      tab: 'glossario',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto atlas-paper-grid">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-10 pt-8 sm:pt-14 pb-16 space-y-10 sm:space-y-16">
        {/* 1. EDITORIAL HERO — Calm, asymmetric, high-craft typography */}
        <section className="atlas-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div className="flex items-center gap-3 text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#63625C]">
              <span>Atlas Visual de Conhecimento</span>
              <span className="h-px w-6 sm:w-8 bg-black/15" />
              <span>2 Universos Ativos</span>
            </div>

            <h1 className="font-editorial text-[34px] sm:text-[56px] leading-[1.06] sm:leading-[1.04] tracking-[-0.028em] text-[#111110] font-normal">
              Conhecimento complexo,{' '}
              <span className="italic text-[#4A4944]">visualizado com clareza.</span>
            </h1>

            <p className="text-[14.5px] sm:text-[15.5px] text-[#63625C] leading-[1.65] max-w-xl">
              O MindAtlas transforma áreas exigentes em mapas visuais, ligações vivas e exploração
              por níveis — da arquitetura de tecnologia à banca e mercados financeiros, para ver o
              todo e descer até às dúvidas ao detalhe.
            </p>
          </div>

          {/* Right-aligned tactile Command Search */}
          <div className="lg:col-span-5 space-y-3">
            <form onSubmit={handleSubmit}>
              <div className="group relative flex items-center rounded-2xl bg-white border border-black/[0.1] shadow-[0_2px_8px_rgba(17,17,16,0.03),0_12px_32px_-12px_rgba(17,17,16,0.07)] focus-within:border-[#111110]/40 focus-within:shadow-[0_12px_36px_-10px_rgba(17,17,16,0.14)] transition-all duration-300">
                <Search className="w-4 h-4 text-[#8C8A82] group-focus-within:text-[#111110] absolute left-4 pointer-events-none transition-colors duration-200" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Pesquisar conceito, sigla ou padrão..."
                  className="w-full pl-11 pr-28 py-3.5 rounded-2xl bg-transparent text-[13.5px] text-[#111110] placeholder:text-[#9A9890] outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111110] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium tracking-[0.01em] transition-all duration-200 cursor-pointer"
                >
                  <span>Explorar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Quiet editorial search prompts — no bulky pill clutter */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 text-[11.5px]">
              <span className="font-mono uppercase tracking-[0.12em] text-[10px] text-[#9A9890]">
                Acesso rápido
              </span>
              {QUICK_SEARCH_PROMPTS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onQuickSearch(term)}
                  className="text-[#63625C] hover:text-[#111110] underline decoration-black/15 hover:decoration-[#111110] underline-offset-4 transition-colors duration-200 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2. FLAGSHIP UNIVERSE FOLIO — Signature Obsidian Plate (clickable anywhere to enter IT) */}
        <section className="atlas-reveal-1">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onEnterITTopic('maps')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterITTopic('maps');
              }
            }}
            className="group/folio relative rounded-[26px] bg-[#121211] text-[#FAFAF8] border border-black/10 hover:border-[#C9A86A]/45 shadow-[0_24px_64px_-20px_rgba(17,17,16,0.34)] hover:shadow-[0_28px_72px_-18px_rgba(17,17,16,0.46)] transition-all duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/60"
          >
            {/* Subtle top champagne ambient glow */}
            <div
              className="pointer-events-none absolute -top-24 right-12 w-96 h-64 rounded-full opacity-20 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(201,168,106,0.55) 0%, rgba(18,18,17,0) 70%)',
              }}
            />

            {/* Main Folio Body */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                {/* Refined Monograph Stamp — zero cliché pills */}
                <div className="flex items-center gap-3 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#A8A69E]">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />
                  <span>Edição I · Universo Disponível</span>
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-editorial text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.02em] font-normal text-[#FAFAF8]">
                    IT &amp; Tecnologia
                    <span className="block italic text-[#B8B5AC] text-2xl sm:text-[30px] mt-1">
                      Do chip de silício à Cloud, Dados &amp; IA
                    </span>
                  </h2>
                  <p className="text-[13.5px] sm:text-[14px] text-[#9E9C94] leading-[1.65] max-w-xl pt-1">
                    Hardware, redes, cibersegurança, bases de dados, integração empresarial,
                    arquitetura de dados (ODL/EDL/ADL), plataformas SaaS e inteligência artificial
                    ligados de ponta a ponta.
                  </p>
                </div>

                {/* Precision Tabular Specification Bar */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 pt-3 border-t border-white/[0.08]">
                  {[
                    { value: ALL_CONCEPTS.length, label: 'Conceitos' },
                    { value: RELATIONS.length, label: 'Relações' },
                    { value: SUBMAPS.length, label: 'Mapas' },
                    { value: USE_CASES.length, label: 'Blueprints' },
                    { value: ACRONYMS.length, label: 'Siglas' },
                  ].map((stat) => (
                    <div key={stat.label} className="space-y-0.5">
                      <div className="font-mono text-lg sm:text-xl font-medium tabular-nums text-[#FAFAF8]">
                        {stat.value}
                      </div>
                      <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#8E8C84]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Primary CTA */}
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterITTopic('maps');
                    }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FAFAF8] hover:bg-white text-[#111110] text-[13px] font-semibold tracking-[-0.01em] shadow-[0_4px_20px_rgba(250,250,248,0.14)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                  >
                    <span>Entrar em IT &amp; Tecnologia</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterITTopic('usecases');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C9A86A] hover:text-[#DFC289] transition-colors duration-200 cursor-pointer"
                  >
                    <span>Explorar os {USE_CASES.length} Blueprints</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterITTopic('lab');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[12.5px] font-mono text-[#C9A86A] hover:text-[#DFC289] transition-colors duration-200 cursor-pointer"
                  >
                    <span>Lab &amp; Produção</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 transition-opacity" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterITTopic('memory');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[12.5px] font-mono text-[#A8A69E] hover:text-[#FAFAF8] transition-colors duration-200 cursor-pointer"
                  >
                    <span>
                      Memória Ativa
                      {masteredCount > 0 || reviewCount > 0
                        ? ` · ${masteredCount}/${ALL_CONCEPTS.length}`
                        : ''}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Architectural Vector Diagram */}
              <div className="lg:col-span-5 hidden sm:block">
                <div className="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-3 aspect-[16/10] flex items-center justify-center">
                  <AtlasConstellationArt activePillar={hoveredPillar} />
                </div>
              </div>
            </div>

            {/* Bottom Integrated 4-Pillar Workspace Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
            >
              {pillars.map((pillar, idx) => (
                <button
                  key={pillar.tab}
                  type="button"
                  onMouseEnter={() => setHoveredPillar(idx)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  onClick={() => onEnterITTopic(pillar.tab)}
                  className="group text-left px-6 py-5 hover:bg-white/[0.04] transition-colors duration-300 cursor-pointer flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#C9A86A]/85">
                      {pillar.index}
                    </div>
                    <div className="text-[13.5px] font-medium text-[#FAFAF8] group-hover:translate-x-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      {pillar.label}
                    </div>
                    <div className="text-[11.5px] text-[#8E8C84]">{pillar.detail}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/25 group-hover:text-[#C9A86A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2B. EDITION II — BANCA & MERCADOS FINANCEIROS (Sovereign Emerald Monograph Folio) */}
        <section className="atlas-reveal-2">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onEnterBankingTopic('panorama')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterBankingTopic('panorama');
              }
            }}
            className="group/banking relative rounded-[26px] bg-[#0B1F1A] text-[#F6F3EC] border border-[#0B1F1A] hover:border-[#D4B475]/55 shadow-[0_24px_64px_-20px_rgba(11,31,26,0.42)] hover:shadow-[0_28px_72px_-18px_rgba(11,31,26,0.56)] transition-all duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4B475]/60"
          >
            {/* Sovereign Brass & Emerald ambient light */}
            <div
              className="pointer-events-none absolute -top-24 left-12 w-96 h-64 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,180,117,0.55) 0%, rgba(11,31,26,0) 70%)',
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#D4B475]">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5EEAD4]" />
                  <span>Edição II · Universo Disponível</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.02em] font-normal text-[#F6F3EC]">
                    Banca &amp; Mercados Financeiros
                    <span className="block italic text-[#C5D1CC] text-2xl sm:text-[29px] mt-1">
                      Da visão macro do sistema às dúvidas ao detalhe
                    </span>
                  </h2>
                  <p className="text-[13.5px] sm:text-[14px] text-[#9CB5AC] leading-[1.65] max-w-xl pt-1">
                    Explora por 4 níveis de profundidade: começa nos 6 pilares (BCE, Banca Comercial,
                    Mercados, Investimento, Pagamentos SEPA/T+1 e Basileia/DORA) e desce até
                    exemplos numéricos, circuitos reais, simuladores e dúvidas concretas.
                  </p>
                </div>

                {/* Sovereign Tabular Specification Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-white/[0.08]">
                  {[
                    { value: BANKING_STATS.pillars, label: 'Pilares Macro' },
                    { value: BANKING_STATS.topics, label: 'Mecanismos' },
                    { value: BANKING_STATS.questions, label: 'Dúvidas Q&A' },
                    { value: BANKING_STATS.glossaryTerms, label: 'Rácios & Termos' },
                  ].map((stat) => (
                    <div key={stat.label} className="space-y-0.5">
                      <div className="font-mono text-lg sm:text-xl font-medium tabular-nums text-[#F6F3EC]">
                        {stat.value}
                      </div>
                      <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#8FA89F]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterBankingTopic('panorama');
                    }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F6F3EC] hover:bg-white text-[#0B1F1A] text-[13px] font-semibold tracking-[-0.01em] transition-all duration-300 cursor-pointer"
                  >
                    <span>Entrar em Banca &amp; Mercados</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterBankingTopic('duvidas');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#D4B475] hover:text-[#E8D2A2] transition-colors cursor-pointer"
                  >
                    <span>Abrir Banco de Dúvidas</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterBankingTopic('glossario');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[12.5px] font-mono text-[#9CB5AC] hover:text-[#F6F3EC] transition-colors cursor-pointer"
                  >
                    <span>3 Simuladores</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </div>

              {/* Right Column: Bespoke Sovereign Financial Constellation Vector */}
              <div className="lg:col-span-5 hidden sm:block">
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-3 aspect-[16/10] flex items-center justify-center">
                  <BankingHomeArtwork activePillarIdx={hoveredBankingPillar} />
                </div>
              </div>
            </div>

            {/* Bottom 4 Banking Pillars Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]"
            >
              {bankingPillars.map((p, idx) => (
                <button
                  key={p.tab}
                  type="button"
                  onMouseEnter={() => setHoveredBankingPillar(idx)}
                  onMouseLeave={() => setHoveredBankingPillar(null)}
                  onClick={() => onEnterBankingTopic(p.tab)}
                  className="group text-left px-6 py-5 hover:bg-white/[0.04] transition-colors duration-300 cursor-pointer flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#D4B475]/85">
                      {p.index}
                    </div>
                    <div className="text-[13.5px] font-medium text-[#F6F3EC] group-hover:translate-x-0.5 transition-transform duration-300">
                      {p.label}
                    </div>
                    <div className="text-[11.5px] text-[#8FA89F]">{p.detail}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/25 group-hover:text-[#D4B475] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CURATED PATHWAYS — Clean 2x3 Editorial Index (No Box Clutter) */}
        <section className="atlas-reveal-2 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-black/[0.09]">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Índice Selecionado
              </div>
              <h2 className="font-editorial text-2xl sm:text-[28px] text-[#111110] font-normal mt-0.5">
                Por onde começar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onEnterITTopic('maps')}
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Ver todos os {SUBMAPS.length} sub-mapas</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {CURATED_PATHWAYS.map((item) => (
              <button
                key={item.submapId}
                type="button"
                onClick={() => onEnterITTopic('maps', item.submapId)}
                className="group text-left py-5 px-3 -mx-3 rounded-xl border-b border-black/[0.07] hover:bg-black/[0.025] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span className="font-mono text-[11px] text-[#9A9890] group-hover:text-[#111110] transition-colors pt-1 shrink-0">
                    {item.index}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                      {item.category}
                    </div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#111110] group-hover:translate-x-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      {item.title}
                    </h3>
                    <p className="text-[12.5px] text-[#63625C] leading-[1.55] line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-black/20 group-hover:text-[#111110] group-hover:translate-x-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </section>

        {/* 4. UPCOMING EDITIONS — Quiet Architectural Footer Strip */}
        <section className="atlas-reveal-3 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
              Próximas Edições em Preparação
            </div>
            <button
              type="button"
              onClick={onOpenRoadmap}
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Ver plano de novas edições</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-black/[0.08] divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
            {UPCOMING_EDITIONS.map((ed) => (
              <div
                key={ed.roman}
                className="py-5 md:py-6 md:px-6 first:md:pl-0 last:md:pr-0 space-y-1.5 opacity-75 hover:opacity-100 transition-opacity duration-300"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-editorial italic text-lg text-[#9A9890]">{ed.roman}.</span>
                  <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-[#111110]">
                    {ed.title}
                  </h3>
                </div>
                <p className="text-[12px] text-[#63625C] leading-[1.6] pl-6">{ed.scope}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
