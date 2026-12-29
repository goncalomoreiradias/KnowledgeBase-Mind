import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Filter,
  RotateCcw,
  SlidersHorizontal,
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

interface NuanceConstraint {
  id: string;
  label: string;
  hint: string;
  boostIds: string[];
  boostTags: string[];
}

const GOALS: GoalOption[] = [
  {
    id: 'integrate',
    label: 'Integrar sistemas / Platform IDP',
    subtitle: 'APIs, Kafka, Sagas, MFT/EDI, Webhooks ou Internal Developer Platform (IDP)',
    boostTags: ['integracao', 'eip', 'kafka', 'mft', 'ipaas', 'webhooks', 'saga', 'idp', 'golden-paths'],
    boostIds: [
      'bp-sync-integration-resilience',
      'bp-async-queues-vs-streams',
      'bp-orchestration-choreography-saga',
      'bp-file-batch-mft-edi',
      'bp-ipaas-apiled-vs-esb',
      'bp-webhooks-reverse-etl',
      'bp-idp-golden-paths',
    ],
  },
  {
    id: 'data-modernize',
    label: 'Modernizar Legacy, BDs & Dados',
    subtitle: 'Migração Zero-Downtime, Mainframe CDC, ODL/EDL/ADL, Data Mesh ou Strangler Fig',
    boostTags: ['mainframe', 'cdc', 'odl', 'edl', 'adl', 'data mesh', 'strangler fig', 'migracao', 'zero-downtime'],
    boostIds: [
      'bp-zero-downtime-db-migration',
      'uc-mainframe-to-cloud',
      'uc-data-layers-governance',
      'uc-database-modernization',
      'bp-strangler-fig-monolith',
      'bp-data-mesh-federated',
    ],
  },
  {
    id: 'payments-ledger',
    label: 'Pagamentos, Ledger, Fraude & Reservas',
    subtitle: 'Antifraude <50 ms, Ledger Double-Entry, Reservas sem Double-Booking ou Open Banking',
    boostTags: ['fraude', 'ledger', 'double-entry', 'pagamentos', 'reservas', 'double-booking', 'open banking'],
    boostIds: [
      'bp-fraud-scoring-sub50ms',
      'bp-immutable-double-entry-ledger',
      'bp-high-contention-inventory',
      'bp-realtime-payments-antifraud',
      'bp-open-banking-api-economy',
    ],
  },
  {
    id: 'ai-automation',
    label: 'IA Soberana, RAG, ML RT & Automação',
    subtitle: 'IA Privada com ACL/EU AI Act, Agentes/MCP, Feature Store ML ou Hiperautomação',
    boostTags: ['ia', 'ia-soberana', 'llm', 'rag', 'acl', 'agentes', 'feature-store', 'ml', 'bpm', 'model armor'],
    boostIds: [
      'bp-sovereign-private-ai-rag',
      'uc-enterprise-ai-agents',
      'bp-fraud-scoring-sub50ms',
      'bp-predictive-ml-feature-store',
      'bp-hyperautomation-bpm-ai-rpa',
      'uc-e2e-secure-ai-request',
    ],
  },
  {
    id: 'security-resilience',
    label: 'Segurança, Saúde, Zero Trust & DR',
    subtitle: 'Landing Zone, Saúde FHIR/DICOM, Multi-Região DR, Ransomware WORM ou PKI',
    boostTags: ['zero-trust', 'zero trust', 'fhir', 'dicom', 'dora', 'ransomware', 'worm', 'dr', 'pki', 'ciam', 'siem'],
    boostIds: [
      'bp-health-fhir-dicom-zerotrust',
      'bp-cloud-landing-zone-zerotrust',
      'bp-multiregion-ha-dr',
      'bp-cyber-recovery-ransomware',
      'bp-pki-certificates-workload-identity',
      'bp-ciam-b2c-identity',
      'bp-observability-siem-soc',
    ],
  },
  {
    id: 'apps-video-offline',
    label: 'Apps, Box TV/Streaming, Offline & Escala',
    subtitle: 'IPTV/OTT Multi-CDN, POS/Campo Offline-First, Mobile, Picos 20x ou SaaS B2B',
    boostTags: ['iptv', 'ott', 'hls', 'drm', 'offline-first', 'crdt', 'mobile', 'ecommerce', 'saas', 'frontend'],
    boostIds: [
      'bp-telco-iptv-ott-5g',
      'bp-offline-first-pos-field',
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
    id: 'energy-industry-retail',
    label: 'Energia, Indústria 4.0, Retalho OMS & ERP',
    subtitle: 'Smart Grid (EDP), OT/IT Edge (Autoeuropa), Stock OMS RT (Sonae/Zara) ou SAP Clean Core',
    boostTags: ['energia', 'smart-grid', 'ami', 'industria-40', 'ot', 'oms', 'stock', 'retalho', 'crm', 'cdp', 'erp', 'iot'],
    boostIds: [
      'bp-energy-smartgrid-ami',
      'bp-industry40-ot-it-predictive',
      'bp-retail-omnichannel-oms',
      'bp-iot-edge-telemetry',
      'uc-crm-cdp-customer360',
      'bp-erp-clean-core-integration',
    ],
  },
];

const PATTERNS = [
  { id: 'any', label: 'Qualquer estilo / Indiferente' },
  {
    id: 'sync',
    label: 'Resposta imediata em tempo real (Síncrono / APIs / Sub-50 ms)',
    tags: ['sincrona', 'api', 'rest', 'grpc', 'pagamentos', 'sub-50ms', 'fraude', 'reservas', 'pesquisa', 'mobile'],
  },
  {
    id: 'async',
    label: 'Desacoplado por Eventos, Filas, Streaming ou IoT (Assíncrono)',
    tags: ['assincrona', 'kafka', 'cdc', 'event', 'saga', 'webhooks', 'iot', 'mqtt', 'smart-grid', 'oms'],
  },
  {
    id: 'batch',
    label: 'Ficheiros B2B, Batch, Migração, Analítica ou Governação',
    tags: ['mft', 'edi', 'batch', 'edl', 'adl', 'data mesh', 'erp', 'migracao', 'reconciliacao'],
  },
  {
    id: 'security',
    label: 'Foco máximo em Segurança, Soberania, Zero Trust ou Compliance',
    tags: ['zero-trust', 'zero trust', 'dora', 'nis2', 'ransomware', 'worm', 'pki', 'ia-soberana', 'eu-ai-act', 'fhir', 'ot'],
  },
];

const NUANCE_CONSTRAINTS: NuanceConstraint[] = [
  {
    id: 'sub-50ms',
    label: 'Latência < 50 ms',
    hint: 'Decisão síncrona sem consultar OLTP/LLMs lentos',
    boostIds: ['bp-fraud-scoring-sub50ms', 'bp-high-contention-inventory', 'bp-industry40-ot-it-predictive', 'bp-realtime-payments-antifraud'],
    boostTags: ['sub-50ms', 'redis', 'flink', 'feature-store', 'edge'],
  },
  {
    id: 'zero-loss-ledger',
    label: 'Zero Perda / Contabilidade',
    hint: 'Exatidão ao cêntimo, Double-Entry, Idempotência',
    boostIds: ['bp-immutable-double-entry-ledger', 'bp-retail-omnichannel-oms', 'bp-realtime-payments-antifraud', 'bp-orchestration-choreography-saga'],
    boostTags: ['ledger', 'double-entry', 'reconciliacao', 'acid', 'outbox'],
  },
  {
    id: 'offline-edge',
    label: 'Offline-First / Sem Rede',
    hint: 'POS, técnicos em caves/campo ou fábrica sem WAN',
    boostIds: ['bp-offline-first-pos-field', 'bp-industry40-ot-it-predictive', 'bp-energy-smartgrid-ami', 'bp-retail-omnichannel-oms'],
    boostTags: ['offline-first', 'local-first', 'crdt', 'sqlite', 'pos', 'edge'],
  },
  {
    id: 'sovereign-airgap',
    label: 'Soberania / On-Prem / Air-Gap',
    hint: 'Dados não saem da UE/DC, Data Diode ou BYOK',
    boostIds: ['bp-sovereign-private-ai-rag', 'bp-industry40-ot-it-predictive', 'bp-health-fhir-dicom-zerotrust', 'bp-cyber-recovery-ransomware'],
    boostTags: ['ia-soberana', 'acl', 'eu-ai-act', 'purdue', 'ot', 'byok', 'worm', 'ransomware'],
  },
  {
    id: 'high-contention',
    label: 'Alta Contenção (Sem Double-Booking)',
    hint: 'Último assento/bilhete/SKU sob picos 100×',
    boostIds: ['bp-high-contention-inventory', 'bp-retail-omnichannel-oms', 'bp-highscale-ecommerce-saas', 'bp-immutable-double-entry-ledger'],
    boostTags: ['double-booking', 'locking', 'reservas', 'bilhetica', 'oms'],
  },
  {
    id: 'zero-downtime',
    label: 'Zero-Downtime / Legacy 24/7',
    hint: 'Trocar BD/Core em voo com rollback real',
    boostIds: ['bp-zero-downtime-db-migration', 'uc-mainframe-to-cloud', 'bp-strangler-fig-monolith', 'bp-multiregion-ha-dr'],
    boostTags: ['zero-downtime', 'migracao', 'cdc', 'shadow-traffic', 'mainframe', 'strangler fig'],
  },
  {
    id: 'video-iot-stream',
    label: 'Vídeo Live / IoT Contínuo',
    hint: 'Tbps em Multi-CDN, DRM, MQTT ou Time-Series',
    boostIds: ['bp-telco-iptv-ott-5g', 'bp-energy-smartgrid-ami', 'bp-iot-edge-telemetry', 'bp-industry40-ot-it-predictive'],
    boostTags: ['iptv', 'ott', 'hls', 'drm', 'mqtt', 'timeseries', 'smart-grid'],
  },
  {
    id: 'scale-teams-idp',
    label: 'Escala Multi-Squad (IDP)',
    hint: '50+ engenheiros, Golden Paths e Compliance-as-Code',
    boostIds: ['bp-idp-golden-paths', 'bp-data-mesh-federated', 'bp-frontend-scale-mfe-designsystem', 'bp-cloud-landing-zone-zerotrust'],
    boostTags: ['idp', 'platform-engineering', 'golden-paths', 'backstage', 'data mesh'],
  },
];

const SECTORS: (BlueprintSector | 'Todos')[] = [
  'Todos',
  'Banca & Finanças',
  'Retalho & E-Commerce',
  'Telecom & Media',
  'Energia & Utilities',
  'Aviação & Mobilidade',
  'Indústria & IoT',
  'Saúde & Pharma',
  'SaaS & Tech',
  'Seguros',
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
  const [selectedGoalId, setSelectedGoalId] = useState<string>('payments-ledger');
  const [selectedPatternId, setSelectedPatternId] = useState<string>('any');
  const [selectedSector, setSelectedSector] = useState<BlueprintSector | 'Todos'>('Todos');
  const [selectedNuances, setSelectedNuances] = useState<string[]>([]);

  const totalOptionsCount = useMemo(
    () => USE_CASES.reduce((acc, bp) => acc + bp.options.length, 0),
    []
  );

  const toggleNuance = (id: string) => {
    setSelectedNuances((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const recommendations = useMemo(() => {
    const goal = GOALS.find((g) => g.id === selectedGoalId);
    const pattern = PATTERNS.find((p) => p.id === selectedPatternId);
    const activeNuances = NUANCE_CONSTRAINTS.filter((n) => selectedNuances.includes(n.id));

    const scored: { bp: UseCase; score: number; reasons: string[] }[] = USE_CASES.map((bp) => {
      let score = 0;
      const reasons: string[] = [];

      if (goal) {
        if (goal.boostIds.includes(bp.id)) {
          score += 55;
          reasons.push('Alinhado ao objetivo principal');
        }
        const tagHits = goal.boostTags.filter((t) =>
          bp.tags.some((bt) => bt.toLowerCase().includes(t))
        ).length;
        score += tagHits * 9;
      }

      if (pattern && pattern.tags) {
        const pHits = pattern.tags.filter(
          (t) =>
            bp.tags.some((bt) => bt.toLowerCase().includes(t)) ||
            bp.summary.toLowerCase().includes(t)
        ).length;
        if (pHits > 0) {
          score += pHits * 14;
          reasons.push('Estilo técnico compatível');
        }
      }

      if (selectedSector !== 'Todos') {
        if (bp.sectors.includes(selectedSector)) {
          score += 24;
          reasons.push(`Comprovado em ${selectedSector}`);
        }
      }

      // Nuance / Mini-Pormenor constraints carry decisive architectural weight!
      for (const nuance of activeNuances) {
        const directHit = nuance.boostIds.includes(bp.id);
        const tagHits = nuance.boostTags.filter(
          (t) =>
            bp.tags.some((bt) => bt.toLowerCase().includes(t)) ||
            bp.businessContext.toLowerCase().includes(t) ||
            bp.summary.toLowerCase().includes(t)
        ).length;

        if (directHit || tagHits > 0) {
          score += (directHit ? 48 : 0) + tagHits * 12;
          reasons.unshift(`Resolve: ${nuance.label}`);
        }
      }

      return { bp, score, reasons };
    });

    return scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [selectedGoalId, selectedPatternId, selectedSector, selectedNuances]);

  if (!isOpen) return null;

  return (
    <div
      className="atlas-fade fixed inset-0 z-50 bg-[#111110]/55 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-[0_32px_80px_-20px_rgba(17,17,16,0.45)] border border-black/[0.1] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 sm:py-5 border-b border-black/[0.08] flex items-center justify-between gap-4 bg-[#FAFAF8] shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#121211] text-[#C9A86A] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#8C8A82]">
                <span>Guia de Decisão Arquitetural</span>
                <span>·</span>
                <span className="text-[#7D5B1C] font-semibold">
                  {USE_CASES.length} Blueprints · {totalOptionsCount} Opções Reais
                </span>
              </div>
              <h2 className="font-editorial text-2xl font-normal text-[#111110] leading-tight">
                Que Blueprint escolher — e qual a alternativa se um pormenor impedir?
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#8C8A82] hover:text-[#111110] hover:bg-black/[0.05] cursor-pointer shrink-0"
            aria-label="Fechar guia de decisão"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {GOALS.map((g) => {
                const active = selectedGoalId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGoalId(g.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-sm'
                        : 'bg-[#FAFAF8] hover:bg-black/[0.03] text-[#111110] border-black/[0.08]'
                    }`}
                  >
                    <div className="text-xs font-semibold leading-snug">{g.label}</div>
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

          {/* Step 4 (Prominent!): Critical Constraint / Mini-Pormenor */}
          <div className="rounded-2xl bg-[#FBF8F1] border border-[#C9A86A]/40 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#7D5B1C] font-semibold flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                02 · Restrição Crítica / &ldquo;Mini-Pormenor&rdquo; que Muda a Arquitetura (Opcional · Multi-Seleção)
              </div>
              {selectedNuances.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedNuances([])}
                  className="text-[11px] font-mono text-[#7D5B1C] hover:underline cursor-pointer"
                >
                  Limpar restrições ({selectedNuances.length})
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {NUANCE_CONSTRAINTS.map((n) => {
                const active = selectedNuances.includes(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => toggleNuance(n.id)}
                    className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-xs'
                        : 'bg-white text-[#2A2926] border-[#C9A86A]/30 hover:border-[#111110]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[11.5px] font-semibold leading-tight">{n.label}</span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          active ? 'bg-[#C9A86A]' : 'bg-black/10'
                        }`}
                      />
                    </div>
                    <div
                      className={`text-[10.5px] mt-1 leading-snug ${
                        active ? 'text-[#C8C5BC]' : 'text-[#63625C]'
                      }`}
                    >
                      {n.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3 & 4: Style + Sector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5">
                03 · Estilo técnico ou prioridade
              </div>
              <div className="space-y-1.5">
                {PATTERNS.map((p) => {
                  const active = selectedPatternId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPatternId(p.id)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer flex items-center gap-2.5 ${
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
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82] mb-2.5 flex items-center gap-1.5">
                <Filter className="w-3 h-3" />
                04 · Setor de referência (padrões são transferíveis entre setores!)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SECTORS.map((s) => {
                  const active = selectedSector === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSector(s)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11.5px] font-medium transition-colors cursor-pointer ${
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
                  setSelectedGoalId('payments-ledger');
                  setSelectedPatternId('any');
                  setSelectedSector('Todos');
                  setSelectedNuances([]);
                }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#63625C] hover:text-[#111110] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Repor todos os critérios
              </button>
            </div>
          </div>

          {/* Live Recommendations (Top 6 with Option A/B nuance previews & cross-sector badges) */}
          <div className="pt-5 border-t border-black/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                Top {recommendations.length} Blueprints Recomendados (com alternativas internas Opção A vs. B)
              </div>
              <span className="text-[11px] text-[#63625C]">
                Dica: se um mini-pormenor impedir o #01, compara logo o #02 ou a Opção B dentro do blueprint.
              </span>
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
                  className="group text-left p-4 rounded-2xl bg-[#FAFAF8] hover:bg-white border border-black/[0.08] hover:border-[#111110]/35 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#8C8A82]">
                      <span>
                        0{idx + 1} · {bp.folder.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-black/[0.08] text-[#111110]">
                        {bp.options.length} {bp.options.length === 1 ? 'opção' : 'opções'}
                      </span>
                    </div>

                    <h4 className="text-[14px] font-semibold text-[#111110] leading-snug">
                      {bp.title}
                    </h4>

                    <p className="text-xs text-[#63625C] line-clamp-2 leading-relaxed">
                      {bp.summary}
                    </p>

                    {/* Preview of Option A vs Option B pivot */}
                    {bp.options.length >= 2 && (
                      <div className="rounded-xl bg-white border border-black/[0.06] px-2.5 py-2 space-y-1 text-[11px] text-[#4A4944]">
                        <div className="truncate">
                          <span className="font-mono text-[10px] text-[#0F6B4E] font-semibold mr-1">
                            A:
                          </span>
                          {bp.options[0].name.replace(/^Opção A\s*[—-]\s*/i, '')}
                        </div>
                        <div className="truncate">
                          <span className="font-mono text-[10px] text-[#7D5B1C] font-semibold mr-1">
                            B:
                          </span>
                          {bp.options[1].name.replace(/^Opção B\s*[—-]\s*/i, '')}
                        </div>
                      </div>
                    )}

                    {/* Cross-Sector Applicability Badges */}
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {bp.sectors.slice(0, 3).map((sec) => (
                        <span
                          key={sec}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/[0.04] text-[#575650]"
                        >
                          {sec}
                        </span>
                      ))}
                      {bp.sectors.length > 3 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/[0.04] text-[#8C8A82]">
                          +{bp.sectors.length - 3} setores
                        </span>
                      )}
                    </div>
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
