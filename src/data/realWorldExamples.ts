import type { RealWorldMapExample } from '../types/realWorldExamples';
import { REAL_WORLD_EXAMPLES_PART_A } from './realWorldExamplesPartA';
import { REAL_WORLD_EXAMPLES_PART_B } from './realWorldExamplesPartB';

export const ALL_REAL_WORLD_EXAMPLES: RealWorldMapExample[] = [
  ...REAL_WORLD_EXAMPLES_PART_A,
  ...REAL_WORLD_EXAMPLES_PART_B,
];

/**
 * Returns curated real-world examples relevant to a specific opened sub-map.
 * Falls back to cross-cutting flagship examples for macro/foundational maps so
 * every opened map can offer grounded real-world visibility.
 */
export function getExamplesForSubmap(submapId: string): RealWorldMapExample[] {
  const direct = ALL_REAL_WORLD_EXAMPLES.filter((ex) => ex.submapIds.includes(submapId));
  if (direct.length > 0) return direct;
  // Foundational maps (e.g. silicon, web/mobile basics) still benefit from flagship examples
  return ALL_REAL_WORLD_EXAMPLES.slice(0, 3);
}
