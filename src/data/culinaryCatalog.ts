import { normalizeText } from '../engine/graphEngine';
import type { CulinaryIngredient, FlavorProfile } from '../types/culinary';
import { CULINARY_INGREDIENTS } from './culinaryIngredients';
import { PART1_PROTEINS_DAIRY } from './encyclopedia/part1ProteinsDairy';
import { PART2_PRODUCE_FUNGI } from './encyclopedia/part2ProduceFungi';
import { PART3_HERBS_SPICES_GRAINS } from './encyclopedia/part3HerbsSpicesGrains';
import { PART4_PANTRY_FERMENTS_PASTRY } from './encyclopedia/part4PantryFermentsPastry';
import { PART5_GLOBAL_LARDER } from './encyclopedia/part5GlobalLarder';
import { PART6_GLOBAL_SPECIALTIES } from './encyclopedia/part6GlobalSpecialties';
import { PART7_WORLD_GASTRONOMY } from './encyclopedia/part7WorldGastronomy';
import { PART8_REGIONAL_WORLD_ATLAS } from './encyclopedia/part8RegionalWorldAtlas';
import type { EncyclopediaGroup } from './encyclopedia/schema';

/**
 * Generates a soft warm paper-like tint from any hex color (blends ~92% warm ivory #FAFAF8 + 8% colorHex).
 */
function hexToWarmTint(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#F7F4EE';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '#F7F4EE';
  const mix = (channel: number, base: number) => Math.round(base * 0.9 + channel * 0.1);
  const tr = mix(r, 250).toString(16).padStart(2, '0');
  const tg = mix(g, 248).toString(16).padStart(2, '0');
  const tb = mix(b, 244).toString(16).padStart(2, '0');
  return `#${tr}${tg}${tb}`;
}

function slugifyId(name: string): string {
  return (
    'enc-' +
    normalizeText(name)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  );
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function varyFlavor(
  base: [number, number, number, number, number, number],
  seed: number
): FlavorProfile {
  const clamp = (v: number) => Math.max(0, Math.min(5, v));
  const bump = (idx: number) => {
    const b = base[idx];
    if (b === 0) return 0;
    const delta = ((seed >> (idx * 2)) % 3) - 1; // -1, 0, or +1
    // Only apply subtle +-1 variation if base is 2..4 so extremes stay true
    return b >= 2 && b <= 4 ? clamp(b + (delta === 0 ? 0 : delta > 0 ? 1 : 0)) : b;
  };
  return {
    umami: bump(0),
    acidity: bump(1),
    sweetness: bump(2),
    richness: bump(3),
    heat: bump(4),
    aroma: bump(5),
  };
}

const ALL_GROUPS: EncyclopediaGroup[] = [
  ...PART1_PROTEINS_DAIRY,
  ...PART2_PRODUCE_FUNGI,
  ...PART3_HERBS_SPICES_GRAINS,
  ...PART4_PANTRY_FERMENTS_PASTRY,
  ...PART5_GLOBAL_LARDER,
  ...PART6_GLOBAL_SPECIALTIES,
  ...PART7_WORLD_GASTRONOMY,
  ...PART8_REGIONAL_WORLD_ATLAS,
];

function buildFullCatalog(): CulinaryIngredient[] {
  const result: CulinaryIngredient[] = [];
  const seenNames = new Set<string>();
  const seenIds = new Set<string>();

  // 1. Flagship Chef Ingredients always come first
  for (const ing of CULINARY_INGREDIENTS) {
    const norm = normalizeText(ing.name.split('(')[0].trim());
    seenNames.add(norm);
    seenNames.add(normalizeText(ing.name));
    seenIds.add(ing.id);
    result.push({
      ...ing,
      isFlagship: true,
      subCategory: ing.subCategory ?? 'Seleção de Chef',
    });
  }

  // 2. Hydrate Encyclopedia Groups cleanly, skipping any duplicates
  for (const group of ALL_GROUPS) {
    for (let i = 0; i < group.items.length; i++) {
      const raw = group.items[i];
      const parts = raw.split('|').map((s) => s.trim());
      const name = parts[0];
      if (!name) continue;

      const normFull = normalizeText(name);
      const normBase = normalizeText(name.split('(')[0].trim());
      if (seenNames.has(normFull) || seenNames.has(normBase)) continue;

      let id = slugifyId(name);
      if (seenIds.has(id)) {
        id = `${id}-${i}`;
      }

      const seed = hashString(name);
      const originNote = parts[1] || group.defaultOrigin;
      const colorHex =
        parts[2] && parts[2].startsWith('#')
          ? parts[2]
          : group.palette[seed % group.palette.length];
      const oneLiner = parts[3] || group.oneLinerTemplate.replace('{name}', name);

      seenNames.add(normFull);
      seenNames.add(normBase);
      seenIds.add(id);

      result.push({
        id,
        name,
        originNote,
        category: group.category,
        subCategory: group.subCategory,
        isFlagship: false,
        colorHex,
        tintHex: hexToWarmTint(colorHex),
        oneLiner,
        culinaryRole: group.culinaryRole,
        flavorProfile: varyFlavor(group.defaultFlavor, seed),
        pairingIds: group.pairingIds,
        techniqueIds: group.techniqueIds,
        idealTemp: group.idealTemp,
        chefSecret: group.chefSecret,
        storageTip: group.storageTip,
      });
    }
  }

  return result;
}

export const ALL_CULINARY_INGREDIENTS: CulinaryIngredient[] = buildFullCatalog();

export const FLAGSHIP_CULINARY_COUNT = CULINARY_INGREDIENTS.length;

export const CULINARY_INGREDIENT_MAP: Map<string, CulinaryIngredient> = new Map(
  ALL_CULINARY_INGREDIENTS.map((ing) => [ing.id, ing])
);

export const CULINARY_SUBCATEGORIES: string[] = Array.from(
  new Set(ALL_CULINARY_INGREDIENTS.map((ing) => ing.subCategory).filter(Boolean) as string[])
);

/** Pre-normalized search blobs for < 3ms instant search across thousands of ingredients */
export const CULINARY_SEARCH_INDEX: { id: string; blob: string; firstLetter: string }[] =
  ALL_CULINARY_INGREDIENTS.map((ing) => {
    const cleanName = normalizeText(ing.name);
    const firstChar = cleanName.charAt(0).toUpperCase();
    return {
      id: ing.id,
      blob: normalizeText(
        `${ing.name} ${ing.originNote} ${ing.category} ${ing.subCategory ?? ''} ${ing.oneLiner}`
      ),
      firstLetter: /[A-Z]/.test(firstChar) ? firstChar : '#',
    };
  });
