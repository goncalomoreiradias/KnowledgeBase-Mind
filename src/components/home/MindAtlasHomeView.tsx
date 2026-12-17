import React, { useState } from 'react';
import {
  ArrowRight,
  BookA,
  Briefcase,
  Building2,
  Compass,
  GitFork,
  Layers,
  Lock,
  Map as MapIcon,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, RELATIONS, SUBMAPS, USE_CASES } from '../../data';

export type TopicDestinationTab = 'maps' | 'explorer' | 'acronyms' | 'usecases';

interface MindAtlasHomeViewProps {
  onEnterITTopic: (tab?: TopicDestinationTab, submapId?: string) => void;
  onQuickSearch: (query: string) => void;
  onOpenRoadmap: () => void;
}

const FEATURED_SHORTCUTS = [
  {
    submapId: 'eip-integration',
    title: 'Padrões de Integração (EIP)',
    desc: 'REST/gRPC, Circuit Breaker, Filas MQ vs Kafka, Saga/Outbox, MFT/EDI & iPaaS',
    accent: '#4F46E5',
  },
  {
    submapId: 'sa-acronyms-core',
    title: 'Kit Solution Architect',
    desc: 'SLA/RTO/RPO, NFR/ADR, FinOps/TCO, AWS/GCP/Azure, VPC/DMZ & DORA',
    accent: '#4338CA',
  },
  {
    submapId: 'packet-journey',
    title: 'Jornada de um Pedido',
    desc: 'Do clique no browser até DNS, TLS, WAF, Model Armor, Contentor e BD',
    accent: '#0891B2',
  },
  {
    submapId: 'databases-tree',
    title: 'Bases de Dados (SQL vs NoSQL)',
    desc: 'SQL vs Oracle vs PostgreSQL vs MySQL vs MongoDB vs Redis vs Vetores',
    accent: '#059669',
  },
  {
    submapId: 'ai-ecosystem',
    title: 'IA, LLMs, Open-Source & Agentes',
    desc: 'GPUs, API vs Llama/Mistral interno, RAG, MCP e processos de negócio',
    accent: '#9333EA',
  },
  {
    submapId: 'build-ship-app',
    title: 'Criar Apps & App Store vs Play',
    desc: 'Frontend, Backend, Flutter vs Nativo, CI/CD e publicação iOS/Android',
    accent: '#0D9488',
  },
  {
    submapId: 'silicon-to-cloud',
    title: 'Do Chip de Silício à Cloud',
    desc: 'Transístores, CPU (x86/ARM), GPUs, RAM/SSD, Linux, VMs e Kubernetes',
    accent: '#334155',
  },
];

const UPCOMING_TOPICS = [
  {
    id: 'banking-finance',
    title: 'Banca, Mercados & Regulação',
    subtitle: 'Pagamentos SEPA/SWIFT, Crédito, Risco, Basileia, Tesouraria e DORA',
    icon: Building2,
    accent: '#059669',
    plannedModules: ['Core Bancário & Contas', 'Risco de Crédito & Liquidez', 'Regulação BCE / DORA'],
  },
  {
    id: 'product-business',
    title: 'Produto, Estratégia & Negócio',
    subtitle: 'Discovery, Modelos de Receita, Pricing, Métricas SaaS e Go-to-Market',
    icon: TrendingUp,
    accent: '#D97706',
    plannedModules: ['Product Discovery', 'Unit Economics & KPIs', 'Growth & Retenção'],
  },
  {
    id: 'enterprise-leadership',
    title: 'Arquitetura Empresarial & Decisão',
    subtitle: 'Operating Models, Gestão de Portefólio IT, RFPs e Alinhamento Executivo',
    icon: Target,
    accent: '#7C3AED',
    plannedModules: ['Governação & Comités', 'Make vs Buy', 'Transformação Digital'],
  },
];

export const MindAtlasHomeView: React.FC<MindAtlasHomeViewProps> = ({
  onEnterITTopic,
  onQuickSearch,
  onOpenRoadmap,
}) => {
  const [heroQuery, setHeroQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroQuery.trim()) {
      onQuickSearch(heroQuery.trim());
    } else {
      onEnterITTopic('explorer');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-10">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Base de Conhecimento Visual & Relacional
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Bem-vindo ao <span className="text-indigo-600">MindAtlas</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Desconstrói e liga visualmente conceitos complexos — do mais técnico ao mais estratégico.
            Escolhe um tópico abaixo para entrar nos mapas interativos, explorar o mind-map relacional, descodificar siglas ou comparar arquiteturas reais.
          </p>

          {/* Instant Search Bar */}
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto pt-2">
            <div className="relative flex items-center">
              <Search className="w-4.5 h-4.5 text-indigo-500 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder='Pesquisa qualquer conceito ou sigla (ex: "Bases de dados", "CDP", "RTO", "App Store")...'
                className="w-full pl-11 pr-28 py-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Explorar
              </button>
            </div>
          </form>
        </section>

        {/* Topics / Universes Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                Tópicos & Universos de Conhecimento
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Clica num tópico ativo para entrar na área dedicada desse universo
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRoadmap}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              Ver Arquitetura & Roadmap →
            </button>
          </div>

          {/* Primary Active Topic Card: IT & Tecnologia */}
          <div
            onClick={() => onEnterITTopic('maps')}
            className="group relative rounded-3xl bg-white border-2 border-indigo-200 hover:border-indigo-500 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Universo Ativo
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {ALL_CONCEPTS.length} conceitos · {RELATIONS.length} relações clicáveis · {SUBMAPS.length} sub-mapas · {ACRONYMS.length} siglas · {USE_CASES.length} blueprints
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm shrink-0">
                    <Compass className="w-6.5 h-6.5" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                      IT & Tecnologia (Do Chip à Cloud, Dados & IA)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Mapa completo da arquitetura tecnológica mundial: hardware & silício, redes, segurança, Cloud vs On-Prem, apps web/mobile, bases de dados, ODL/EDL/ADL, IA/Agentes, CRM/CDP/ERP e siglas de Solution Architect.
                    </p>
                  </div>
                </div>

                {/* Direct Zone Entry Pills inside IT & Tecnologia */}
                <div
                  className="flex flex-wrap gap-2 pt-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onEnterITTopic('maps')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                    Abrir Mapas Visuais ({SUBMAPS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterITTopic('explorer')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <GitFork className="w-3.5 h-3.5" />
                    Dicionário & Mind-Map
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterITTopic('acronyms')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <BookA className="w-3.5 h-3.5" />
                    Siglas & Acrónimos SA ({ACRONYMS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterITTopic('usecases')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    Blueprints de Arquitetura ({USE_CASES.length})
                  </button>
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-indigo-600 text-slate-400 group-hover:text-white transition-all shrink-0">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Upcoming Future Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {UPCOMING_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.id}
                  className="rounded-2xl bg-white/80 border border-slate-200 p-5 flex flex-col justify-between gap-4 opacity-90"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${topic.accent}15`, color: topic.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                        <Lock className="w-3 h-3" /> Próximo Tópico
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-800">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {topic.subtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    {topic.plannedModules.map((m) => (
                      <span
                        key={m}
                        className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-500"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Entry Sub-Map Shortcuts */}
        <section className="space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Atalhos Diretos — Por onde começar em IT & Tecnologia?
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Salta diretamente para um dos mapas mais procurados por Solution Architects
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {FEATURED_SHORTCUTS.map((sc) => (
              <button
                key={sc.submapId}
                type="button"
                onClick={() => onEnterITTopic('maps', sc.submapId)}
                className="group text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: sc.accent }}
                    />
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-indigo-700">
                      {sc.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-snug">
                    {sc.desc}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 shrink-0 mt-0.5 transition-colors" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
