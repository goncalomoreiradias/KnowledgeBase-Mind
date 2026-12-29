import { normalizeText } from '../../engine/graphEngine';
import type {
  BankingDetailQuestion,
  BankingGlossaryTerm,
  BankingPillar,
  BankingPillarId,
  BankingSubArea,
  BankingTopic,
} from '../../types/banking';
import { BANKING_CIRCUITS, MACRO_FLOW_LENSES } from './circuits';
import { BANKING_GLOSSARY } from './glossary';
import { BANKING_PILLARS_PART_A } from './pillarsPartA';
import { BANKING_PILLARS_PART_B } from './pillarsPartB';

export const BANKING_PILLARS: BankingPillar[] = [
  ...BANKING_PILLARS_PART_A,
  ...BANKING_PILLARS_PART_B,
];

export { BANKING_CIRCUITS, BANKING_GLOSSARY, MACRO_FLOW_LENSES };

export interface ResolvedBankingTopic {
  pillar: BankingPillar;
  subArea: BankingSubArea;
  topic: BankingTopic;
}

export interface ResolvedBankingQuestion {
  pillar: BankingPillar;
  subArea: BankingSubArea;
  topic: BankingTopic;
  question: BankingDetailQuestion;
}

export const ALL_BANKING_TOPICS: ResolvedBankingTopic[] = BANKING_PILLARS.flatMap((pillar) =>
  pillar.subAreas.flatMap((subArea) =>
    subArea.topics.map((topic) => ({ pillar, subArea, topic }))
  )
);

export const ALL_BANKING_QUESTIONS: ResolvedBankingQuestion[] = ALL_BANKING_TOPICS.flatMap(
  ({ pillar, subArea, topic }) =>
    topic.deepQuestions.map((question) => ({ pillar, subArea, topic, question }))
);

export const BANKING_STATS = {
  pillars: BANKING_PILLARS.length,
  subAreas: BANKING_PILLARS.reduce((acc, p) => acc + p.subAreas.length, 0),
  topics: ALL_BANKING_TOPICS.length,
  questions: ALL_BANKING_QUESTIONS.length,
  circuits: BANKING_CIRCUITS.length,
  glossaryTerms: BANKING_GLOSSARY.length,
};

export function findBankingPillar(id: BankingPillarId): BankingPillar | undefined {
  return BANKING_PILLARS.find((p) => p.id === id);
}

export function findBankingTopic(topicId: string): ResolvedBankingTopic | undefined {
  return ALL_BANKING_TOPICS.find((t) => t.topic.id === topicId);
}

export function findBankingQuestion(questionId: string): ResolvedBankingQuestion | undefined {
  return ALL_BANKING_QUESTIONS.find((q) => q.question.id === questionId);
}

export interface BankingSearchHit {
  topics: ResolvedBankingTopic[];
  questions: ResolvedBankingQuestion[];
  glossary: BankingGlossaryTerm[];
}

export function searchBankingKnowledge(rawQuery: string): BankingSearchHit {
  const q = normalizeText(rawQuery);
  if (!q) {
    return { topics: [], questions: [], glossary: [] };
  }

  const topics = ALL_BANKING_TOPICS.filter(({ pillar, subArea, topic }) =>
    normalizeText(
      `${topic.code} ${topic.title} ${topic.subtitle} ${topic.plainPortuguese} ${topic.keyTerms.join(' ')} ${subArea.title} ${pillar.name}`
    ).includes(q)
  );

  const questions = ALL_BANKING_QUESTIONS.filter(({ pillar, topic, question }) =>
    normalizeText(
      `${question.question} ${question.shortAnswer} ${question.detailedExplanation} ${topic.title} ${pillar.name}`
    ).includes(q)
  );

  const glossary = BANKING_GLOSSARY.filter((item) =>
    normalizeText(
      `${item.term} ${item.fullName} ${item.quickDefinition} ${item.practicalExample} ${item.category}`
    ).includes(q)
  );

  return { topics, questions, glossary };
}
