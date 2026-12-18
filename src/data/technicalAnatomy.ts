import { TECHNICAL_ANATOMY_PART_A, type TechnicalAnatomy } from './technicalAnatomyPartA';
import { TECHNICAL_ANATOMY_PART_B } from './technicalAnatomyPartB';
import { TECHNICAL_ANATOMY_PART_C } from './technicalAnatomyPartC';

export type { AnatomyStage, TechnicalAnatomy } from './technicalAnatomyPartA';

export const TECHNICAL_ANATOMIES: Record<string, TechnicalAnatomy> = {
  ...TECHNICAL_ANATOMY_PART_A,
  ...TECHNICAL_ANATOMY_PART_B,
  ...TECHNICAL_ANATOMY_PART_C,
};

export function getTechnicalAnatomy(conceptId?: string): TechnicalAnatomy | undefined {
  if (!conceptId) return undefined;
  return TECHNICAL_ANATOMIES[conceptId];
}
