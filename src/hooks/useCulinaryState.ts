import { useCallback, useEffect, useState } from 'react';
import {
  CULINARY_UPDATED_EVENT,
  CulinaryRepository,
  type CulinaryPersonalState,
} from '../engine/culinaryRepository';
import type { CulinaryRecipe } from '../types/culinary';

export function useCulinaryState() {
  const [state, setState] = useState<CulinaryPersonalState>(() =>
    CulinaryRepository.getState()
  );

  useEffect(() => {
    const sync = () => setState(CulinaryRepository.getState());
    window.addEventListener(CULINARY_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CULINARY_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const upsertUserRecipe = useCallback((recipe: CulinaryRecipe) => {
    setState(CulinaryRepository.upsertUserRecipe(recipe));
  }, []);

  const deleteUserRecipe = useCallback((id: string) => {
    setState(CulinaryRepository.deleteUserRecipe(id));
  }, []);

  const toggleFavoriteRecipe = useCallback((id: string) => {
    setState(CulinaryRepository.toggleFavoriteRecipe(id));
  }, []);

  const toggleFavoriteIngredient = useCallback((id: string) => {
    setState(CulinaryRepository.toggleFavoriteIngredient(id));
  }, []);

  const markRecipeCooked = useCallback((id: string) => {
    setState(CulinaryRepository.markRecipeCooked(id));
  }, []);

  return {
    state,
    upsertUserRecipe,
    deleteUserRecipe,
    toggleFavoriteRecipe,
    toggleFavoriteIngredient,
    markRecipeCooked,
  };
}
