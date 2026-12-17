import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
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
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/55 backdrop-blur-[3px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-[0_32px_80px_-20px_rgba(17,17,16,0.45)] border border-black/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-black/[0.08] flex items-center justify-between gap-4 bg-[#FAFAF8]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#121211] text-[#C9A86A] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Guia de Arquitetura
              </div>
              <h2 className="font-editorial text-2xl font-normal text-[#111110] leading-tight">
                Que Blueprint escolher?
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step 1: Primary Goal */}
          <div>
            <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5">
              01 · Qual é o desafio principal da solução?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {GOALS.map((g) => {
                const active = selectedGoalId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGoalId(g.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-sm'
                        : 'bg-[#FAFAF8] hover:bg-black/[0.03] text-[#111110] border-black/[0.08]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{g.label}</div>
                    <div
                      className={`text-[11px] mt-1 leading-snug ${
                        active ? 'text-[#A8A69E]' : 'text-[#63625C]'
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5">
                02 · Estilo técnico ou prioridade
              </div>
              <div className="space-y-1.5">
                {PATTERNS.map((p) => {
                  const active = selectedPatternId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPatternId(p.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer flex items-center gap-2.5 ${
                        active
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                          : 'bg-white text-[#3F3E3A] border-black/[0.08] hover:bg-[#FAFAF8]'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#C9A86A]' : 'text-black/15'
                        }`}
                      />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5">
                03 · Setor / contexto de negócio
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SECTORS.map((s) => {
                  const active = selectedSector === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSector(s)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111110] text-[#FAFAF8] border-[#111110]'
                          : 'bg-[#FAFAF8] text-[#4A4944] border-black/[0.08] hover:border-black/[0.2]'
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
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Repor critérios
              </button>
            </div>
          </div>

          {/* Live Recommendations */}
          <div className="pt-5 border-t border-black/[0.08]">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-3">
              Blueprints Recomendados ({recommendations.length})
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
                  className="group text-left p-4 rounded-2xl bg-[#FAFAF8] hover:bg-white border border-black/[0.08] hover:border-[#111110]/35 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-[10px] text-[#8C8A82]">
                      <span>
                        0{idx + 1} · {bp.folder.toUpperCase()}
                      </span>
                      <span>
                        {bp.options.length} {bp.options.length === 1 ? 'opção' : 'opções'}
                      </span>
                    </div>
                    <h4 className="text-[14px] font-semibold text-[#111110] leading-snug">
                      {bp.title}
                    </h4>
                    <p className="text-xs text-[#63625C] mt-1 line-clamp-2 leading-relaxed">
                      {bp.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-black/[0.06]">
                    <span className="text-[11px] font-mono text-[#7D5B1C] truncate">
                      {reasons[0] ?? 'Recomendado'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#111110] shrink-0">
                      Abrir{' '}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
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
