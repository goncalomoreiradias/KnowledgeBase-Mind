import { useCallback, useEffect, useState } from 'react';
import {
  LEARNING_UPDATED_EVENT,
  LearningRepository,
  type LearningState,
  type MasteryStatus,
} from '../engine/learningRepository';

export function useLearningState() {
  const [state, setState] = useState<LearningState>(() => LearningRepository.getState());

  useEffect(() => {
    const sync = () => setState(LearningRepository.getState());
    window.addEventListener(LEARNING_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(LEARNING_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const getMastery = useCallback(
    (conceptId: string): MasteryStatus => state.conceptMastery[conceptId] ?? 'unexplored',
    [state.conceptMastery]
  );

  const isConceptBookmarked = useCallback(
    (conceptId: string): boolean => state.bookmarkedConceptIds.includes(conceptId),
    [state.bookmarkedConceptIds]
  );

  const isBlueprintBookmarked = useCallback(
    (blueprintId: string): boolean => state.bookmarkedBlueprintIds.includes(blueprintId),
    [state.bookmarkedBlueprintIds]
  );

  const setConceptMastery = useCallback((conceptId: string, status: MasteryStatus) => {
    setState(LearningRepository.setConceptMastery(conceptId, status));
  }, []);

  const setManyConceptsMastered = useCallback((conceptIds: string[]) => {
    setState(LearningRepository.setManyConceptsMastered(conceptIds));
  }, []);

  const toggleConceptBookmark = useCallback((conceptId: string) => {
    setState(LearningRepository.toggleConceptBookmark(conceptId));
  }, []);

  const toggleBlueprintBookmark = useCallback((blueprintId: string) => {
    setState(LearningRepository.toggleBlueprintBookmark(blueprintId));
  }, []);

  const recordSessionResult = useCallback(
    (correct: number, answered: number, bonusXp = 0) => {
      setState(LearningRepository.recordSessionResult(correct, answered, bonusXp));
    },
    []
  );

  const recordScenarioResult = useCallback(
    (
      scenarioId: string,
      scorePct: number,
      correctPoints: number,
      totalPoints: number,
      xpEarned: number
    ) => {
      setState(
        LearningRepository.recordScenarioResult(
          scenarioId,
          scorePct,
          correctPoints,
          totalPoints,
          xpEarned
        )
      );
    },
    []
  );

  return {
    state,
    getMastery,
    isConceptBookmarked,
    isBlueprintBookmarked,
    setConceptMastery,
    setManyConceptsMastered,
    toggleConceptBookmark,
    toggleBlueprintBookmark,
    recordSessionResult,
    recordScenarioResult,
  };
}
