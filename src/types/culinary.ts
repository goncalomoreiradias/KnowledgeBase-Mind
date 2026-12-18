export type IngredientCategory =
  | 'Gorduras & Lácteos'
  | 'Carnes & Mar'
  | 'Vegetais & Fungos'
  | 'Frutas & Frutos Secos'
  | 'Ervas & Especiarias'
  | 'Cereais, Farinhas & Grãos'
  | 'Fermentados & Umami'
  | 'Ácidos & Citrinos'
  | 'Vinhos & Destilados'
  | 'Doces & Pastelaria';

export interface FlavorProfile {
  umami: number; // 0..5
  acidity: number; // 0..5
  sweetness: number; // 0..5
  richness: number; // 0..5
  heat: number; // 0..5
  aroma: number; // 0..5
}

export interface CulinaryIngredient {
  id: string;
  name: string;
  originNote: string;
  category: IngredientCategory;
  /** Fine-grained culinary family (e.g. 'Queijos Portugueses', 'Peixes de Mar', 'Massas Italianas') */
  subCategory?: string;
  /** True for the 36 curated flagship chef cards with extended bespoke editorial notes */
  isFlagship?: boolean;
  /** Authentic natural color signature representing this ingredient */
  colorHex: string;
  /** Subtle warm tint surface */
  tintHex: string;
  oneLiner: string;
  culinaryRole: string;
  flavorProfile: FlavorProfile;
  /** IDs of other CulinaryIngredients that pair brilliantly */
  pairingIds: string[];
  /** Technique IDs where this ingredient shines */
  techniqueIds: string[];
  idealTemp: string;
  chefSecret: string;
  storageTip: string;
}

export type TechniqueCategory =
  | 'Calor Seco & Brasa'
  | 'Calor Húmido & Baixa Temp.'
  | 'Emulsões & Molhos'
  | 'Preparação & Cura'
  | 'Pastelaria & Massa';

export interface CulinaryTechnique {
  id: string;
  name: string;
  originTerm: string;
  category: TechniqueCategory;
  colorHex: string;
  difficulty: 'Essencial' | 'Chef Criativo' | 'Alta Cozinha';
  tempRange: string;
  timeRange: string;
  equipment: string[];
  oneLiner: string;
  scienceWhy: string;
  steps: string[];
  sensoryCue: string;
  commonMistakes: string[];
  signatureExamples: string[];
}

export type RecipeCategory =
  | 'Salgados & Massas'
  | 'Churrascos & Grelha'
  | 'Assados & Forno'
  | 'Mar & Peixe'
  | 'Doces & Pastelaria'
  | 'Molhos & Bases';

export interface RecipeIngredientLine {
  id: string;
  ingredientId?: string;
  name: string;
  amount: number | null; // null for "q.b."
  unit: string;
  prepNote?: string;
  colorHex?: string;
}

export interface RecipeStep {
  id: string;
  order: number;
  title: string;
  instruction: string;
  instrument: string;
  temperature?: string;
  durationMinutes?: number;
  durationLabel?: string;
  speedOrIntensity?: string;
  sensoryCue?: string;
}

export interface CulinaryRecipe {
  id: string;
  title: string;
  subtitle: string;
  category: RecipeCategory;
  difficulty: 'Acessível' | 'Intermédia' | 'Chef';
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  coverImage?: string;
  colorHex: string;
  chefNote?: string;
  story: string;
  equipment: string[];
  techniqueIds: string[];
  ingredients: RecipeIngredientLine[];
  steps: RecipeStep[];
  finishingTouch: string;
  isUserCreated?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const KITCHEN_INSTRUMENTS = [
  'Frigideira Ferro Fundido',
  'Frigideira Aço Inox',
  'Caçarola Ferro Esmaltado (Le Creuset)',
  'Panela de Cobre / Molhos',
  'Forno Ventilado',
  'Grelha a Carvão / Kamado',
  'Churrasqueira / Brasa Direta',
  'Robô de Cozinha / Bimby',
  'Batedeira Planetária',
  'Varinha Mágica / Liquidificador',
  'Termocirculador Sous-Vide',
  'Wok de Aço Carbono',
  'Tábua & Faca de Chef',
  'Termómetro Digital de Sonda',
  'Maçarico de Cozinha',
  'Forma de Mola / Tabuleiro',
  'Descanso / Bancada',
] as const;

export const SPEED_INTENSITY_PRESETS = [
  'Lume Alto (selagem rápida)',
  'Lume Médio (controlado)',
  'Lume Mínimo (confit / redução lenta)',
  'Fogo Indireto (brasa lateral)',
  'Fogo Direto (brasa viva)',
  'Mexer vigorosamente (emulsão)',
  'Envolver suavemente (espátula)',
  'Bater em castelo (Vel. Máxima)',
  'Robô Vel. 3–4 (cozer/mexer)',
  'Robô Vel. 8–10 (triturar fino)',
  'Sovar 8–10 min (rede glúten)',
  'Descanso (redistribuir sucos)',
] as const;
