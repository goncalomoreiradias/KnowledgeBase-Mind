import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { USE_CASES } from '../../data';
import type { BlueprintSector, UseCase } from '../../types/schema';

interface GoalOption {
  id: string;
  label: string;
  subtitle: string;
  boostTags: string[];
  boostIds: string[];
}

const GOALS: GoalOption[] = [
  {
    id: 'integrate',
    label: 'Integrar sistemas / aplicações',
    subtitle: 'APIs síncronas, Filas/Kafka, Sagas, Ficheiros MFT/EDI, SaaS/iPaaS ou Webhooks',
    boostTags: ['integracao', 'eip', 'kafka', 'mft', 'ipaas', 'webhooks', 'saga', 'circuit breaker'],
    boostIds: [
      'bp-sync-integration-resilience',
      'bp-async-queues-vs-streams',
      'bp-orchestration-choreography-saga',
      'bp-file-batch-mft-edi',
      'bp-ipaas-apiled-vs-esb',
      'bp-webhooks-reverse-etl',
    ],
  },
  {
    id: 'data-modernize',
    label: 'Modernizar Legacy / Dados (ODL, EDL, ADL)',
    subtitle: 'Mainframe/CDC, Lakehouse, Data Mesh, saída de Oracle ou Strangler Fig',
    boostTags: ['mainframe', 'cdc', 'odl', 'edl', 'adl', 'data mesh', 'strangler fig', 'postgresql'],
    boostIds: [
      'uc-mainframe-to-cloud',
      'uc-data-layers-governance',
      'uc-database-modernization',
      'bp-strangler-fig-monolith',
      'bp-data-mesh-federated',
    ],
  },
  {
    id: 'ai-automation',
    label: 'Aplicar IA, LLMs, ML ou Hiperautomação',
    subtitle: 'RAG, Agentes/MCP, Open-Weight privado, Credit Scoring ML ou BPM + IA',
    boostTags: ['ia', 'llm', 'rag', 'agentes', 'machine learning', 'bpm', 'model armor'],
    boostIds: [
      'uc-enterprise-ai-agents',
      'bp-predictive-ml-feature-store',
      'bp-hyperautomation-bpm-ai-rpa',
      'uc-e2e-secure-ai-request',
    ],
  },
  {
    id: 'security-resilience',
    label: 'Blindar Segurança, Resiliência & Compliance',
    subtitle: 'Landing Zone, Zero Trust, Multi-Região DR, Ransomware WORM, PKI ou CIAM',
    boostTags: ['zero trust', 'dora', 'ransomware', 'worm', 'dr', 'pki', 'ciam', 'siem'],
    boostIds: [
      'bp-cloud-landing-zone-zerotrust',
      'bp-multiregion-ha-dr',
      'bp-cyber-recovery-ransomware',
      'bp-pki-certificates-workload-identity',
      'bp-ciam-b2c-identity',
      'bp-observability-siem-soc',
    ],
  },
  {
    id: 'apps-scale',
    label: 'Lançar Apps, Web, Mobile, E-Commerce ou SaaS',
    subtitle: 'iOS/Android, Picos 20x, SaaS Multi-Tenant, Pesquisa Híbrida, Push ou QA',
    boostTags: ['mobile', 'ecommerce', 'saas', 'frontend', 'pesquisa', 'notificacoes', 'qa', 'pagamentos'],
    boostIds: [
      'uc-mobile-app-ios-android',
      'bp-highscale-ecommerce-saas',
      'bp-saas-b2b-multitenant',
      'bp-frontend-scale-mfe-designsystem',
      'bp-search-discovery-hybrid',
      'bp-realtime-comms-push-chat',
      'bp-qa-testing-load-chaos',
    ],
  },
  {
    id: 'business-iot',
    label: 'CRM, CDP, ERP (SAP), Pagamentos ou IoT',
    subtitle: 'Visão 360º do Cliente, SAP Clean Core, Open Banking/SEPA ou Sensores Edge',
    boostTags: ['crm', 'cdp', 'erp', 'sap', 'pagamentos', 'open banking', 'iot'],
    boostIds: [
      'uc-crm-cdp-customer360',
      'bp-erp-clean-core-integration',
      'bp-realtime-payments-antifraud',
      'bp-open-banking-api-economy',
      'bp-iot-edge-telemetry',
    ],
  },
];

const PATTERNS = [
  { id: 'any', label: 'Qualquer estilo / Indiferente' },
  { id: 'sync', label: 'Resposta imediata em tempo real (Síncrono / APIs)', tags: ['sincrona', 'api', 'rest', 'grpc', 'pagamentos', 'pesquisa', 'mobile', 'frontend'] },
  { id: 'async', label: 'Desacoplado por Eventos, Filas ou Streaming (Assíncrono)', tags: ['assincrona', 'kafka', 'cdc', 'event', 'saga', 'webhooks', 'notificacoes', 'iot'] },
  { id: 'batch', label: 'Ficheiros B2B, Batch, Analítica ou Governação', tags: ['mft', 'edi', 'batch', 'edl', 'adl', 'data mesh', 'erp', 'saft'] },
  { id: 'security', label: 'Foco máximo em Segurança, Identidade ou Compliance (DORA/RGPD)', tags: ['zero trust', 'dora', 'ransomware', 'worm', 'pki', 'ciam', 'model armor', 'siem'] },
];

const SECTORS: (BlueprintSector | 'Todos')[] = [
  'Todos',
  'Banca & Finanças',
  'Retalho & E-Commerce',
  'SaaS & Tech',
  'Seguros',
  'Telecom & Media',
  'Indústria & IoT',
  'Saúde & Pharma',
  'Setor Público',
];

interface BlueprintDecisionWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBlueprint: (blueprintId: string) => void;
}

export const BlueprintDecisionWizard: React.FC<BlueprintDecisionWizardProps> = ({
  isOpen,
  onClose,
  onSelectBlueprint,
}) => {
  const [selectedGoalId, setSelectedGoalId] = useState<string>('integrate');
  const [selectedPatternId, setSelectedPatternId] = useState<string>('any');
  const [selectedSector, setSelectedSector] = useState<BlueprintSector | 'Todos'>('Todos');

  const recommendations = useMemo(() => {
    const goal = GOALS.find((g) => g.id === selectedGoalId);
    const pattern = PATTERNS.find((p) => p.id === selectedPatternId);

    const scored: { bp: UseCase; score: number; reasons: string[] }[] = USE_CASES.map((bp) => {
      let score = 0;
      const reasons: string[] = [];

      if (goal) {
        if (goal.boostIds.includes(bp.id)) {
          score += 60;
          reasons.push('Correspondência direta ao objetivo');
        }
        const tagHits = goal.boostTags.filter((t) =>
          bp.tags.some((bt) => bt.includes(t))
        ).length;
        score += tagHits * 10;
      }

      if (pattern && pattern.tags) {
        const pHits = pattern.tags.filter((t) =>
          bp.tags.some((bt) => bt.includes(t)) || bp.summary.toLowerCase().includes(t)
        ).length;
        if (pHits > 0) {
          score += pHits * 16;
          reasons.push('Alinhado com o estilo de comunicação/foco');
        }
      }

      if (selectedSector !== 'Todos') {
        if (bp.sectors.includes(selectedSector)) {
          score += 22;
          reasons.push(`Comprovado em ${selectedSector}`);
        }
      }

      return { bp, score, reasons };
    });

    return scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [selectedGoalId, selectedPatternId, selectedSector]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-gradient-to-r from-indigo-50/70 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Guia Interativo de Decisão — Que Blueprint Escolher?
              </h2>
              <p className="text-xs text-slate-500">
                Responde a 3 critérios rápidos para descobrir os Blueprints mais indicados entre os {USE_CASES.length} disponíveis
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step 1: Primary Goal */}
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-2.5">
              1. Qual é o desafio principal da solução?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {GOALS.map((g) => {
                const active = selectedGoalId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGoalId(g.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 hover:bg-indigo-50/60 text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{g.label}</div>
                    <div
                      className={`text-[11px] mt-0.5 leading-snug ${
                        active ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {g.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 & 3: Style + Sector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-2">
                2. Estilo técnico / prioridade principal?
              </div>
              <div className="space-y-1.5">
                {PATTERNS.map((p) => {
                  const active = selectedPatternId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPatternId(p.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                        active
                          ? 'bg-indigo-50 text-indigo-900 border-indigo-400'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-indigo-600' : 'text-slate-300'
                        }`}
                      />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 mb-2">
                3. Setor / contexto de negócio?
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SECTORS.map((s) => {
                  const active = selectedSector === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSector(s)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedGoalId('integrate');
                  setSelectedPatternId('any');
                  setSelectedSector('Todos');
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Repor critérios
              </button>
            </div>
          </div>

          {/* Live Recommendations */}
          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Blueprints Recomendados para este Cenário ({recommendations.length})
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendations.map(({ bp, reasons }, idx) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    onSelectBlueprint(bp.id);
                    onClose();
                  }}
                  className="group text-left p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-400 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-indigo-700">
                        #{idx + 1} · {bp.folder}
                      </span>
                      <span className="text-[10.5px] font-semibold text-slate-400">
                        {bp.options.length} {bp.options.length === 1 ? 'opção' : 'opções'}
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-800 leading-snug">
                      {bp.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {bp.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                    <span className="text-[11px] font-semibold text-emerald-700 truncate">
                      {reasons[0] ?? 'Recomendado'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 shrink-0">
                      Abrir <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
