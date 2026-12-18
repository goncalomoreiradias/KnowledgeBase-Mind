import { doc, getDoc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';
import {
  CulinaryRepository,
  registerCulinaryCloudSyncHook,
  type CulinaryPersonalState,
} from '../engine/culinaryRepository';
import {
  LearningRepository,
  registerLearningCloudSyncHook,
  type LearningState,
  type MasteryStatus,
} from '../engine/learningRepository';
import type { CulinaryRecipe } from '../types/culinary';
import { db } from './firebase';

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error';

interface CloudUserDoc {
  learning?: LearningState;
  culinary?: CulinaryPersonalState;
  updatedAt?: string;
}

const MASTERY_RANK: Record<MasteryStatus, number> = {
  unexplored: 0,
  review: 1,
  mastered: 2,
};

function mergeUniqueStrings(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b]));
}

function mergeRecipes(local: CulinaryRecipe[] = [], remote: CulinaryRecipe[] = []): CulinaryRecipe[] {
  const byId = new Map<string, CulinaryRecipe>();
  for (const r of remote) byId.set(r.id, r);
  for (const r of local) {
    const existing = byId.get(r.id);
    if (!existing) {
      byId.set(r.id, r);
    } else {
      const localTs = r.updatedAt ?? r.createdAt ?? '';
      const remoteTs = existing.updatedAt ?? existing.createdAt ?? '';
      if (localTs >= remoteTs) byId.set(r.id, r);
    }
  }
  return Array.from(byId.values()).sort((a, b) =>
    (b.updatedAt ?? b.createdAt ?? '').localeCompare(a.updatedAt ?? a.createdAt ?? '')
  );
}

function mergeCulinaryState(
  local: CulinaryPersonalState,
  remote?: CulinaryPersonalState
): CulinaryPersonalState {
  if (!remote) return local;
  const cookedCounts: Record<string, number> = { ...(remote.cookedCounts ?? {}) };
  for (const [id, count] of Object.entries(local.cookedCounts ?? {})) {
    cookedCounts[id] = Math.max(cookedCounts[id] ?? 0, count);
  }
  return {
    userRecipes: mergeRecipes(local.userRecipes, remote.userRecipes),
    favoriteRecipeIds: mergeUniqueStrings(local.favoriteRecipeIds, remote.favoriteRecipeIds),
    favoriteIngredientIds: mergeUniqueStrings(
      local.favoriteIngredientIds,
      remote.favoriteIngredientIds
    ),
    cookedCounts,
  };
}

function mergeLearningState(local: LearningState, remote?: LearningState): LearningState {
  if (!remote) return local;

  const conceptMastery: Record<string, MasteryStatus> = { ...(remote.conceptMastery ?? {}) };
  for (const [id, st] of Object.entries(local.conceptMastery ?? {})) {
    const prev = conceptMastery[id] ?? 'unexplored';
    if (MASTERY_RANK[st] >= MASTERY_RANK[prev]) {
      conceptMastery[id] = st;
    }
  }

  const lastReviewedAt: Record<string, string> = { ...(remote.lastReviewedAt ?? {}) };
  for (const [id, ts] of Object.entries(local.lastReviewedAt ?? {})) {
    if (!lastReviewedAt[id] || ts > lastReviewedAt[id]) {
      lastReviewedAt[id] = ts;
    }
  }

  const scenarioResults = { ...(remote.scenarioResults ?? {}) };
  for (const [id, res] of Object.entries(local.scenarioResults ?? {})) {
    const prev = scenarioResults[id];
    if (!prev) {
      scenarioResults[id] = res;
    } else {
      scenarioResults[id] = {
        bestScore: Math.max(prev.bestScore, res.bestScore),
        attempts: Math.max(prev.attempts, res.attempts),
        completedAt: res.completedAt > prev.completedAt ? res.completedAt : prev.completedAt,
      };
    }
  }

  return {
    conceptMastery,
    bookmarkedConceptIds: mergeUniqueStrings(
      local.bookmarkedConceptIds,
      remote.bookmarkedConceptIds
    ),
    bookmarkedBlueprintIds: mergeUniqueStrings(
      local.bookmarkedBlueprintIds,
      remote.bookmarkedBlueprintIds
    ),
    lastReviewedAt,
    sessionsCompleted: Math.max(local.sessionsCompleted, remote.sessionsCompleted ?? 0),
    totalCorrect: Math.max(local.totalCorrect, remote.totalCorrect ?? 0),
    totalAnswered: Math.max(local.totalAnswered, remote.totalAnswered ?? 0),
    streakDays: Math.max(local.streakDays, remote.streakDays ?? 0),
    lastSessionDate:
      (local.lastSessionDate ?? '') >= (remote.lastSessionDate ?? '')
        ? local.lastSessionDate
        : remote.lastSessionDate,
    xp: Math.max(local.xp, remote.xp ?? 0),
    scenarioResults,
  };
}

let activeUid: string | null = null;
let unsubscribeSnapshot: Unsubscribe | null = null;
let pushTimer: ReturnType<typeof setTimeout> | null = null;
let isApplyingRemote = false;
let statusListener: ((status: SyncStatus) => void) | null = null;

function setStatus(status: SyncStatus) {
  statusListener?.(status);
}

export function setCloudSyncStatusListener(fn: ((status: SyncStatus) => void) | null) {
  statusListener = fn;
}

/**
 * Schedules a debounced push of local Learning + Culinary states to Firestore `users/{uid}`.
 * Called automatically by LearningRepository & CulinaryRepository on every save.
 */
export function scheduleCloudPush(): void {
  if (!db || !activeUid || isApplyingRemote) return;
  if (pushTimer) clearTimeout(pushTimer);
  setStatus('syncing');

  const uid = activeUid;
  pushTimer = setTimeout(async () => {
    if (!db || activeUid !== uid) return;
    try {
      const ref = doc(db, 'users', uid);
      const payload: CloudUserDoc = {
        learning: LearningRepository.getState(),
        culinary: CulinaryRepository.getState(),
        updatedAt: new Date().toISOString(),
      };
      await setDoc(ref, payload, { merge: true });
      setStatus('synced');
    } catch (err) {
      console.warn('[MindAtlas CloudSync] Push failed:', err);
      setStatus('error');
    }
  }, 400);
}

/**
 * Starts real-time Cloud Sync for a signed-in Google user:
 * 1. Reads remote `users/{uid}` and merges non-destructively with local data.
 * 2. Writes merged state back to Firestore so both devices stay in lockstep.
 * 3. Subscribes to live Firestore updates (PC <-> Mobile real-time sync).
 */
export async function startCloudSync(uid: string): Promise<void> {
  stopCloudSync();
  if (!db) {
    setStatus('local');
    return;
  }

  activeUid = uid;
  setStatus('syncing');
  const ref = doc(db, 'users', uid);

  try {
    const snap = await getDoc(ref);
    const remote = snap.exists() ? (snap.data() as CloudUserDoc) : undefined;

    const mergedLearning = mergeLearningState(LearningRepository.getState(), remote?.learning);
    const mergedCulinary = mergeCulinaryState(CulinaryRepository.getState(), remote?.culinary);

    isApplyingRemote = true;
    LearningRepository.saveState(mergedLearning, { skipCloudPush: true });
    CulinaryRepository.saveState(mergedCulinary, { skipCloudPush: true });
    isApplyingRemote = false;

    await setDoc(
      ref,
      {
        learning: mergedLearning,
        culinary: mergedCulinary,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    setStatus('synced');

    // Real-time listener for changes coming from another device (e.g. phone <-> PC)
    unsubscribeSnapshot = onSnapshot(
      ref,
      (docSnap) => {
        if (docSnap.metadata.hasPendingWrites || !docSnap.exists()) return;
        const data = docSnap.data() as CloudUserDoc;
        isApplyingRemote = true;
        if (data.learning) {
          LearningRepository.saveState(data.learning, { skipCloudPush: true });
        }
        if (data.culinary) {
          CulinaryRepository.saveState(data.culinary, { skipCloudPush: true });
        }
        isApplyingRemote = false;
        setStatus('synced');
      },
      (err) => {
        console.warn('[MindAtlas CloudSync] Snapshot error:', err);
        setStatus('error');
      }
    );
  } catch (err) {
    isApplyingRemote = false;
    console.warn('[MindAtlas CloudSync] Initial sync error:', err);
    setStatus('error');
  }
}

export function stopCloudSync(): void {
  if (pushTimer) {
    clearTimeout(pushTimer);
    pushTimer = null;
  }
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = null;
  }
  activeUid = null;
  setStatus('local');
}

// Register automatic cloud sync hooks on both repositories (no circular imports)
registerLearningCloudSyncHook(scheduleCloudPush);
registerCulinaryCloudSyncHook(scheduleCloudPush);
