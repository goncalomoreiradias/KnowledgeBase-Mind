export type BankingTab = 'panorama' | 'fluxos' | 'duvidas' | 'glossario';

export type BankingPillarId =
  | 'central-banking'
  | 'commercial-banking'
  | 'capital-markets'
  | 'investment-asset'
  | 'payments-clearing'
  | 'risk-regulation';

export type BankingLevel = 'Essencial' | 'Intermédio' | 'Avançado';

export type QuestionCategory =
  | 'Como funciona'
  | 'Diferença'
  | 'Números & Fórmula'
  | 'Crise & Risco';

export interface BankingDetailQuestion {
  id: string;
  question: string;
  category: QuestionCategory;
  level: BankingLevel;
  shortAnswer: string;
  detailedExplanation: string;
  formulaOrRule?: {
    label: string;
    expression: string;
    interpretation: string;
  };
  realWorldCase?: {
    title: string;
    summary: string;
  };
  followUpQuestionIds?: string[];
}

export interface BankingNumericalExample {
  title: string;
  scenario: string;
  rows: {
    label: string;
    value: string;
    note?: string;
    highlight?: 'positive' | 'negative' | 'accent';
  }[];
  takeaway: string;
}

export interface BankingTopic {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: BankingLevel;
  plainPortuguese: string;
  executiveSummary: string;
  howItWorksSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  numericalExample: BankingNumericalExample;
  watchOutFor: {
    title: string;
    contrastWith: string;
    explanation: string;
  };
  keyTerms: string[];
  relatedTopicIds: string[];
  deepQuestions: BankingDetailQuestion[];
}

export interface BankingSubArea {
  id: string;
  code: string;
  title: string;
  tagline: string;
  actors: string[];
  topics: BankingTopic[];
}

export interface BankingPillar {
  id: BankingPillarId;
  roman: string;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  roleInSystem: string;
  accentHex: string;
  surfaceTint: string;
  anchorMetric: {
    label: string;
    value: string;
    context: string;
  };
  connectedPillarIds: {
    targetId: BankingPillarId;
    flowLabel: string;
  }[];
  subAreas: BankingSubArea[];
}

export interface MacroFlowLens {
  id: 'money-liquidity' | 'rates-transmission' | 'capital-markets' | 'risk-safeguards';
  label: string;
  shortLabel: string;
  summary: string;
  activePillarIds: BankingPillarId[];
  edges: {
    from: BankingPillarId;
    to: BankingPillarId;
    label: string;
  }[];
}

export interface BankingCircuitStep {
  id: string;
  order: number;
  actor: string;
  role: string;
  pillarId: BankingPillarId;
  actionTitle: string;
  whatHappens: string;
  balanceSheetImpact: string;
  timingAndCost: string;
  criticalDetailQuestion: {
    question: string;
    answer: string;
  };
  linkedTopicId?: string;
}

export interface BankingCircuit {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  horizon: string;
  summary: string;
  keyTakeaway: string;
  steps: BankingCircuitStep[];
}

export interface BankingGlossaryTerm {
  id: string;
  term: string;
  fullName: string;
  category:
    | 'Política Monetária'
    | 'Banca Comercial'
    | 'Mercados & Ativos'
    | 'Pagamentos'
    | 'Risco & Regulação'
    | 'Avaliação & Rácios';
  pillarId: BankingPillarId;
  topicId?: string;
  quickDefinition: string;
  practicalExample: string;
  formula?: string;
}
