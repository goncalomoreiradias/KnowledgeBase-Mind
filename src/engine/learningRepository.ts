export type MasteryStatus = 'unexplored' | 'review' | 'mastered';

export interface ScenarioAttemptResult {
  bestScore: number; // 0..100
  attempts: number;
  completedAt: string;
}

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
  xp: number;
  scenarioResults: Record<string, ScenarioAttemptResult>;
}

export interface ArchitectRank {
  tier: string;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export const ARCHITECT_RANKS: ArchitectRank[] = [
  { tier: 'I', title: 'Explorer', minXp: 0, nextXp: 150 },
  { tier: 'II', title: 'Associate Architect', minXp: 150, nextXp: 400 },
  { tier: 'III', title: 'Solution Architect', minXp: 400, nextXp: 800 },
  { tier: 'IV', title: 'Senior Architect', minXp: 800, nextXp: 1400 },
  { tier: 'V', title: 'Principal Architect', minXp: 1400, nextXp: 2200 },
  { tier: 'VI', title: 'Distinguished Fellow', minXp: 2200, nextXp: null },
];

export function getArchitectRank(xp: number): ArchitectRank {
  let current = ARCHITECT_RANKS[0];
  for (const r of ARCHITECT_RANKS) {
    if (xp >= r.minXp) current = r;
  }
  return current;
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
  xp: 0,
  scenarioResults: {},
};

let onLocalSaveHook: (() => void) | null = null;

export function registerLearningCloudSyncHook(fn: (() => void) | null): void {
  onLocalSaveHook = fn;
}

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

function computeNextStreak(state: LearningState): { streakDays: number; lastSessionDate: string } {
  const today = getTodayIso();
  const yesterday = getYesterdayIso();
  if (state.lastSessionDate === today) {
    return { streakDays: Math.max(1, state.streakDays), lastSessionDate: today };
  }
  if (state.lastSessionDate === yesterday) {
    return { streakDays: state.streakDays + 1, lastSessionDate: today };
  }
  return { streakDays: 1, lastSessionDate: today };
}

/**
 * Abstracted Learning, Mastery & Gamification Repository (LocalStorage for PoC,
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
        sessionsCompleted:
          typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
        totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
        totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
        streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
        lastSessionDate: parsed.lastSessionDate ?? null,
        xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
        scenarioResults: parsed.scenarioResults ?? {},
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(state: LearningState, options?: { skipCloudPush?: boolean }): LearningState {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    emitChange();
    if (!options?.skipCloudPush) {
      onLocalSaveHook?.();
    }
    return state;
  },

  setConceptMastery(conceptId: string, status: MasteryStatus): LearningState {
    const state = this.getState();
    const prev = state.conceptMastery[conceptId] ?? 'unexplored';
    const nextMastery = { ...state.conceptMastery };
    if (status === 'unexplored') {
      delete nextMastery[conceptId];
    } else {
      nextMastery[conceptId] = status;
    }
    const xpGain = status === 'mastered' && prev !== 'mastered' ? 15 : 0;
    return this.saveState({
      ...state,
      conceptMastery: nextMastery,
      lastReviewedAt: {
        ...state.lastReviewedAt,
        [conceptId]: new Date().toISOString(),
      },
      xp: state.xp + xpGain,
    });
  },

  setManyConceptsMastered(conceptIds: string[]): LearningState {
    const state = this.getState();
    const nextMastery = { ...state.conceptMastery };
    const nextReviewed = { ...state.lastReviewedAt };
    const now = new Date().toISOString();
    let xpGain = 0;
    for (const id of conceptIds) {
      if (nextMastery[id] !== 'mastered') {
        xpGain += 15;
      }
      nextMastery[id] = 'mastered';
      nextReviewed[id] = now;
    }
    return this.saveState({
      ...state,
      conceptMastery: nextMastery,
      lastReviewedAt: nextReviewed,
      xp: state.xp + xpGain,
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

  recordSessionResult(correct: number, answered: number, bonusXp = 0): LearningState {
    const state = this.getState();
    const streak = computeNextStreak(state);
    const xpGain = correct * 15 + bonusXp;

    return this.saveState({
      ...state,
      sessionsCompleted: state.sessionsCompleted + 1,
      totalCorrect: state.totalCorrect + correct,
      totalAnswered: state.totalAnswered + answered,
      streakDays: streak.streakDays,
      lastSessionDate: streak.lastSessionDate,
      xp: state.xp + xpGain,
    });
  },

  recordScenarioResult(
    scenarioId: string,
    scorePct: number,
    correctPoints: number,
    totalPoints: number,
    xpEarned: number
  ): LearningState {
    const state = this.getState();
    const streak = computeNextStreak(state);
    const prev = state.scenarioResults[scenarioId];
    const nextResult: ScenarioAttemptResult = {
      bestScore: Math.max(prev?.bestScore ?? 0, scorePct),
      attempts: (prev?.attempts ?? 0) + 1,
      completedAt: new Date().toISOString(),
    };

    return this.saveState({
      ...state,
      sessionsCompleted: state.sessionsCompleted + 1,
      totalCorrect: state.totalCorrect + correctPoints,
      totalAnswered: state.totalAnswered + totalPoints,
      streakDays: streak.streakDays,
      lastSessionDate: streak.lastSessionDate,
      xp: state.xp + xpEarned,
      scenarioResults: {
        ...state.scenarioResults,
        [scenarioId]: nextResult,
      },
    });
  },
};
