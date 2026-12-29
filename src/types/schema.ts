export type UniverseId = 'it-tech' | 'culinary' | 'banking-finance' | 'product-business';

export interface KnowledgeUniverse {
  id: UniverseId;
  name: string;
  shortName: string;
  tagline: string;
  status: 'active' | 'draft' | 'coming_soon';
  accentColor: string;
  conceptCountLabel?: string;
}

export type DomainId =
  | 'silicon-os'
  | 'infra-compute'
  | 'networking'
  | 'security-ai'
  | 'cloud-models'
  | 'software-mobile'
  | 'devops-platform'
  | 'databases'
  | 'data-architecture'
  | 'ai-ecosystem'
  | 'enterprise-apps'
  | 'integration-messaging'
  | 'mainframe-legacy';

export type ConceptLevel = 'Fundamental' | 'Intermédio' | 'Avançado';
export type ParadigmType = 'Agnóstico' | 'On-Prem' | 'Cloud' | 'Híbrido';

export type RelationType =
  | 'contains'
  | 'connects_to'
  | 'secures'
  | 'runs_on'
  | 'specializes_into'
  | 'implements'
  | 'feeds_into'
  | 'governs'
  | 'protocol_of'
  | 'compares_with';

export type ConceptIconName =
  | 'server'
  | 'cpu'
  | 'microchip'
  | 'memory-stick'
  | 'hard-drive'
  | 'network'
  | 'globe'
  | 'router'
  | 'radio'
  | 'shield'
  | 'lock'
  | 'key'
  | 'shield-alert'
  | 'sparkles'
  | 'brain'
  | 'bot'
  | 'cloud'
  | 'cloud-cog'
  | 'layers'
  | 'box'
  | 'boxes'
  | 'container'
  | 'database'
  | 'table'
  | 'file-json'
  | 'zap'
  | 'git-branch'
  | 'git-merge'
  | 'workflow'
  | 'bar-chart'
  | 'warehouse'
  | 'waves'
  | 'book-open'
  | 'check-circle'
  | 'building'
  | 'terminal'
  | 'code'
  | 'smartphone'
  | 'store'
  | 'users'
  | 'briefcase'
  | 'gauge'
  | 'arrow-left-right'
  | 'webhook'
  | 'message-square'
  | 'activity'
  | 'fingerprint'
  | 'eye'
  | 'blocks'
  | 'rocket';

export type VendorId =
  | 'aws'
  | 'gcp'
  | 'azure'
  | 'oracle'
  | 'ibm'
  | 'postgresql'
  | 'mysql'
  | 'sqlserver'
  | 'mongodb'
  | 'redis'
  | 'kafka'
  | 'debezium'
  | 'docker'
  | 'kubernetes'
  | 'snowflake'
  | 'databricks'
  | 'bigquery'
  | 'spark'
  | 'qlik'
  | 'cloudflare'
  | 'nginx'
  | 'model-armor'
  | 'apigee'
  | 'terraform'
  | 'vmware'
  | 'pub-sub'
  | 'dataflow'
  | 'collibra'
  | 'purview'
  | 'dataplex'
  | 'nvidia'
  | 'intel'
  | 'arm'
  | 'linux'
  | 'apple'
  | 'android'
  | 'react'
  | 'flutter'
  | 'java'
  | 'python'
  | 'github'
  | 'datadog'
  | 'openai'
  | 'anthropic'
  | 'gemini'
  | 'meta-llama'
  | 'mistral'
  | 'salesforce'
  | 'sap'
  | 'segment'
  | 'outsystems'
  | 'powerbi'
  | 'looker'
  | 'pinecone'
  | 'huggingface';

export interface Domain {
  id: DomainId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  bgLight: string;
  borderLight: string;
  textAccent: string;
  badgeBg: string;
  icon: ConceptIconName;
}

export interface ConceptComparison {
  targetName: string;
  targetConceptId?: string;
  difference: string;
  whenToUse: string;
}

export interface VendorMapping {
  vendorId: VendorId;
  vendorName: string;
  productName: string;
  role: string;
  cloudOrOnPrem: 'Cloud' | 'On-Prem' | 'Híbrido' | 'Open Source';
}

export type SeniorityLens = 'essential' | 'engineering' | 'architecture';

export interface ConceptFailureMode {
  symptom: string;
  rootCause: string;
  mitigation: string;
}

export interface ConceptDeepQuestion {
  question: string;
  level: 'Júnior' | 'Sénior' | 'Staff';
  answer: string;
}

export interface ConceptMetric {
  label: string;
  value: string;
  note?: string;
}

export interface Concept {
  id: string;
  name: string;
  shortName: string;
  domainId: DomainId;
  submapIds: string[];
  level: ConceptLevel;
  paradigm: ParadigmType;
  icon: ConceptIconName;
  tags: string[];
  aliases: string[];
  oneLiner: string;
  shortDescription: string;
  whyItExists: string;
  businessAnalogy: string;
  deepDive: string;
  historicalContext: string;
  howItWorks: string[];
  comparisons: ConceptComparison[];
  vendorMappings: VendorMapping[];
  realWorldExamples: string[];
  keyTakeaway?: string;
  failureModes?: ConceptFailureMode[];
  deepQuestions?: ConceptDeepQuestion[];
  productionMetrics?: ConceptMetric[];
}

export interface ConceptRelation {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationType;
  label: string;
  explanation: string;
  /** Optional rich technical mechanism/protocol details shown when user clicks the edge! */
  mechanism?: string;
  /** Optional concept ID representing the link itself (e.g. tls-encryption, cdc, vpn-interconnect) */
  relatedConceptId?: string;
  animated?: boolean;
}

export interface SubMap {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  icon: ConceptIconName;
  accentColor: string;
  layoutDirection: 'LR' | 'TB';
  conceptIds: string[];
  highlightSequence?: boolean;
  badge?: string;
}

export interface UseCaseStep {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  layer:
    | 'Origem'
    | 'Ingestão / Rede'
    | 'Segurança'
    | 'Processamento'
    | 'Armazenamento'
    | 'Consumo / Governação';
  vendorId?: VendorId;
  productName: string;
  protocolOrMechanism?: string;
  description: string;
  whyThisComponent: string;
  linkedConceptIds: string[];
}

export interface UseCaseOption {
  id: string;
  name: string;
  tagline: string;
  recommendedFor: string;
  architectureStyle: string;
  latency: string;
  costProfile: 'Baixo' | 'Médio' | 'Alto';
  complexity: 'Baixa' | 'Média' | 'Alta';
  mainframeOrSourceImpact?: string;
  pros: string[];
  cons: string[];
  steps: UseCaseStep[];
}

export type BlueprintSector =
  | 'Banca & Finanças'
  | 'Retalho & E-Commerce'
  | 'Telecom & Media'
  | 'Energia & Utilities'
  | 'Aviação & Mobilidade'
  | 'Saúde & Pharma'
  | 'Indústria & IoT'
  | 'Seguros'
  | 'SaaS & Tech'
  | 'Setor Público';

export interface BlueprintProof {
  reference: string;
  sector: string;
  outcome: string;
}

export interface UseCase {
  id: string;
  folder:
    | 'Integração de Sistemas'
    | 'Dados & Modernização'
    | 'Segurança, Cloud & IA'
    | 'Resiliência & Pagamentos'
    | 'Apps, Mobile & Escala'
    | 'Negócio, CRM/CDP & IoT';
  title: string;
  shortTitle: string;
  summary: string;
  businessContext: string;
  sectors: BlueprintSector[];
  targetNfrs: string[];
  principles: string[];
  realWorldProofs: BlueprintProof[];
  antiPatterns: string[];
  tags: string[];
  relatedConceptIds: string[];
  options: UseCaseOption[];
}

export interface UserIdeaNote {
  id: string;
  useCaseId: string;
  title: string;
  content: string;
  kind: 'Ideia' | 'Dúvida' | 'Decisão' | 'Risco';
  createdAt: string;
  updatedAt: string;
}

export interface CustomUseCaseFolder {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}
