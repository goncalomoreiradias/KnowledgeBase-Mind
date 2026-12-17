export type MasteryStatus = 'unexplored' | 'review' | 'mastered';

export interface LearningState {
  conceptMastery: Record<string, MasteryStatus>;
  bookmarkedConceptIds: string[];
  bookmarkedBlueprintIds: string[];
  lastReviewedAt: Record<string, string>;
  sessionsCompleted: number;
  totalCorrect: number;
  totalAnswered: number;
  streakDays: number;
  lastSessionDate: string | null;
}

const STORAGE_KEY = 'mindatlas_learning_state_v1';
export const LEARNING_UPDATED_EVENT = 'mindatlas-learning-updated';

const DEFAULT_STATE: LearningState = {
  conceptMastery: {},
  bookmarkedConceptIds: [],
  bookmarkedBlueprintIds: [],
  lastReviewedAt: {},
  sessionsCompleted: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  streakDays: 0,
  lastSessionDate: null,
};

function emitChange(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(LEARNING_UPDATED_EVENT));
  }
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

/**
 * Abstracted Learning & Active Memory Repository (LocalStorage for PoC,
 * designed for 1-to-1 swap with PostgreSQL/Supabase per user_id in Phase 2).
 */
export const LearningRepository = {
  getState(): LearningState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw) as Partial<LearningState>;
      return {
        conceptMastery: parsed.conceptMastery ?? {},
        bookmarkedConceptIds: Array.isArray(parsed.bookmarkedConceptIds)
          ? parsed.bookmarkedConceptIds
          : [],
        bookmarkedBlueprintIds: Array.isArray(parsed.bookmarkedBlueprintIds)
          ? parsed.bookmarkedBlueprintIds
          : [],
        lastReviewedAt: parsed.lastReviewedAt ?? {},
        sessionsCompleted: typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
        totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
        totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
        streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
        lastSessionDate: parsed.lastSessionDate ?? null,
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(state: LearningState): LearningState {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    emitChange();
    return state;
  },

  setConceptMastery(conceptId: string, status: MasteryStatus): LearningState {
    const state = this.getState();
    const nextMastery = { ...state.conceptMastery };
    if (status === 'unexplored') {
      delete nextMastery[conceptId];
    } else {
      nextMastery[conceptId] = status;
    }
    const nextReviewed = {
      ...state.lastReviewedAt,
      [conceptId]: new Date().toISOString(),
    };
    return this.saveState({
      ...state,
      conceptMastery: nextMastery,
      lastReviewedAt: nextReviewed,
    });
  },

  toggleConceptBookmark(conceptId: string): LearningState {
    const state = this.getState();
    const exists = state.bookmarkedConceptIds.includes(conceptId);
    const nextIds = exists
      ? state.bookmarkedConceptIds.filter((id) => id !== conceptId)
      : [conceptId, ...state.bookmarkedConceptIds];
    return this.saveState({
      ...state,
      bookmarkedConceptIds: nextIds,
    });
  },

  toggleBlueprintBookmark(blueprintId: string): LearningState {
    const state = this.getState();
    const exists = state.bookmarkedBlueprintIds.includes(blueprintId);
    const nextIds = exists
      ? state.bookmarkedBlueprintIds.filter((id) => id !== blueprintId)
      : [blueprintId, ...state.bookmarkedBlueprintIds];
    return this.saveState({
      ...state,
      bookmarkedBlueprintIds: nextIds,
    });
  },

  recordSessionResult(correct: number, answered: number): LearningState {
    const state = this.getState();
    const today = getTodayIso();
    const yesterday = getYesterdayIso();

    let nextStreak = state.streakDays;
    if (state.lastSessionDate === today) {
      nextStreak = Math.max(1, state.streakDays);
    } else if (state.lastSessionDate === yesterday) {
      nextStreak = state.streakDays + 1;
    } else {
      nextStreak = 1;
    }

    return this.saveState({
      ...state,
      sessionsCompleted: state.sessionsCompleted + 1,
      totalCorrect: state.totalCorrect + correct,
      totalAnswered: state.totalAnswered + answered,
      streakDays: nextStreak,
      lastSessionDate: today,
    });
  },
};
