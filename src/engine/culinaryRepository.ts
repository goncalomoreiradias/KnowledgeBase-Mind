import type { CulinaryRecipe } from '../types/culinary';

export interface CulinaryPersonalState {
  userRecipes: CulinaryRecipe[];
  favoriteRecipeIds: string[];
  favoriteIngredientIds: string[];
  cookedCounts: Record<string, number>;
}

const STORAGE_KEY = 'mindatlas_culinary_state_v1';
export const CULINARY_UPDATED_EVENT = 'mindatlas-culinary-updated';

const DEFAULT_STATE: CulinaryPersonalState = {
  userRecipes: [],
  favoriteRecipeIds: [],
  favoriteIngredientIds: [],
  cookedCounts: {},
};

let onLocalSaveHook: (() => void) | null = null;

export function registerCulinaryCloudSyncHook(fn: (() => void) | null): void {
  onLocalSaveHook = fn;
}

function emitChange(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CULINARY_UPDATED_EVENT));
  }
}

export const CulinaryRepository = {
  getState(): CulinaryPersonalState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw) as Partial<CulinaryPersonalState>;
      return {
        userRecipes: Array.isArray(parsed.userRecipes) ? parsed.userRecipes : [],
        favoriteRecipeIds: Array.isArray(parsed.favoriteRecipeIds) ? parsed.favoriteRecipeIds : [],
        favoriteIngredientIds: Array.isArray(parsed.favoriteIngredientIds)
          ? parsed.favoriteIngredientIds
          : [],
        cookedCounts: parsed.cookedCounts ?? {},
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(
    state: CulinaryPersonalState,
    options?: { skipCloudPush?: boolean }
  ): CulinaryPersonalState {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    emitChange();
    if (!options?.skipCloudPush) {
      onLocalSaveHook?.();
    }
    return state;
  },

  upsertUserRecipe(recipe: CulinaryRecipe): CulinaryPersonalState {
    const state = this.getState();
    const now = new Date().toISOString();
    const stamped: CulinaryRecipe = {
      ...recipe,
      isUserCreated: true,
      createdAt: recipe.createdAt ?? now,
      updatedAt: now,
    };
    const exists = state.userRecipes.some((r) => r.id === stamped.id);
    const nextRecipes = exists
      ? state.userRecipes.map((r) => (r.id === stamped.id ? stamped : r))
      : [stamped, ...state.userRecipes];
    return this.saveState({ ...state, userRecipes: nextRecipes });
  },

  deleteUserRecipe(recipeId: string): CulinaryPersonalState {
    const state = this.getState();
    return this.saveState({
      ...state,
      userRecipes: state.userRecipes.filter((r) => r.id !== recipeId),
      favoriteRecipeIds: state.favoriteRecipeIds.filter((id) => id !== recipeId),
    });
  },

  toggleFavoriteRecipe(recipeId: string): CulinaryPersonalState {
    const state = this.getState();
    const exists = state.favoriteRecipeIds.includes(recipeId);
    return this.saveState({
      ...state,
      favoriteRecipeIds: exists
        ? state.favoriteRecipeIds.filter((id) => id !== recipeId)
        : [recipeId, ...state.favoriteRecipeIds],
    });
  },

  toggleFavoriteIngredient(ingredientId: string): CulinaryPersonalState {
    const state = this.getState();
    const exists = state.favoriteIngredientIds.includes(ingredientId);
    return this.saveState({
      ...state,
      favoriteIngredientIds: exists
        ? state.favoriteIngredientIds.filter((id) => id !== ingredientId)
        : [ingredientId, ...state.favoriteIngredientIds],
    });
  },

  markRecipeCooked(recipeId: string): CulinaryPersonalState {
    const state = this.getState();
    return this.saveState({
      ...state,
      cookedCounts: {
        ...state.cookedCounts,
        [recipeId]: (state.cookedCounts[recipeId] ?? 0) + 1,
      },
    });
  },
};
