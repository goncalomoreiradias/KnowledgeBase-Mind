import type { ConceptIconName, VendorId } from './schema';

export type ExampleNodeRole =
  | 'source'
  | 'broker'
  | 'compute'
  | 'storage'
  | 'security'
  | 'consumer';

export interface ExampleFlowNode {
  id: string;
  title: string;
  subtitle: string;
  /** Left-to-right visual architecture column (0 = Origens, 1 = Ingestão/Backbone, 2 = Processamento/Estado, 3 = Consumo/Destinos) */
  column: 0 | 1 | 2 | 3;
  role: ExampleNodeRole;
  vendorId?: VendorId;
  icon: ConceptIconName;
  techStack: string;
  whatItDoes: string;
  samplePayload?: string;
  linkedConceptId?: string;
}

export interface ExampleFlowEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  /** Exact business/technical data or event fields flowing across this link */
  dataCarried: string;
  protocol: string;
  /** Explicit branch distinction (e.g., "Ramo 1 → ODL Tempo Real" vs. "Ramo 2 → Microserviço Push") */
  branchBadge?: string;
  highlighted?: boolean;
}

export interface RealWorldPublicRef {
  label: string;
  detail: string;
}

export interface RealWorldMapExample {
  id: string;
  /** Sub-map IDs where this real-world example surfaces inside the "Exemplos Reais" button */
  submapIds: string[];
  title: string;
  shortTitle: string;
  organization: string;
  sector: string;
  visibility: 'public' | 'reference-pattern';
  publicReferences?: RealWorldPublicRef[];
  problemStatement: string;
  businessOutcome: string;
  architecturalHighlight: string;
  columnLabels: [string, string, string, string];
  nodes: ExampleFlowNode[];
  edges: ExampleFlowEdge[];
}
