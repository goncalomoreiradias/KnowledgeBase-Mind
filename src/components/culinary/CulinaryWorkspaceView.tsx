import React, { useState } from 'react';
import type { CulinaryRecipe } from '../../types/culinary';
import { CulinaryPantryView } from './CulinaryPantryView';
import { CulinaryRecipesView } from './CulinaryRecipesView';
import { CulinaryStudioCreatorView } from './CulinaryStudioCreatorView';
import { CulinaryTechniquesView } from './CulinaryTechniquesView';

export type CulinaryTab = 'recipes' | 'pantry' | 'techniques' | 'kitchen';

interface CulinaryWorkspaceViewProps {
  activeTab: CulinaryTab;
  onChangeTab: (tab: CulinaryTab) => void;
}

export const CulinaryWorkspaceView: React.FC<CulinaryWorkspaceViewProps> = ({
  activeTab,
  onChangeTab,
}) => {
  const [focusedTechniqueId, setFocusedTechniqueId] = useState<string | null>(null);
  const [editingRecipe, setEditingRecipe] = useState<CulinaryRecipe | null>(null);

  const handleOpenTechnique = (techniqueId: string) => {
    setFocusedTechniqueId(techniqueId);
    onChangeTab('techniques');
  };

  const handleOpenCreator = (recipeToEdit?: CulinaryRecipe) => {
    setEditingRecipe(recipeToEdit ?? null);
    onChangeTab('kitchen');
  };

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden relative">
      {activeTab === 'recipes' && (
        <CulinaryRecipesView
          onOpenCreator={handleOpenCreator}
          onOpenTechnique={handleOpenTechnique}
        />
      )}
      {activeTab === 'pantry' && (
        <CulinaryPantryView onOpenTechnique={handleOpenTechnique} />
      )}
      {activeTab === 'techniques' && (
        <CulinaryTechniquesView initialTechniqueId={focusedTechniqueId} />
      )}
      {activeTab === 'kitchen' && (
        <CulinaryStudioCreatorView
          initialRecipe={editingRecipe}
          onSavedAndViewRecipes={() => onChangeTab('recipes')}
        />
      )}
    </div>
  );
};
