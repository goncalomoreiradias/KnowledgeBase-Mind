import type { IngredientCategory } from '../../types/culinary';

/**
 * Compact encyclopedia item:
 * - Either a plain ingredient name string
 * - Or a pipe-delimited string: "Name | OriginNote | #ColorHex | OneLiner"
 *   (any trailing segment can be omitted and inherits smart family defaults)
 */
export type CompactEncyclopediaItem = string;

export interface EncyclopediaGroup {
  category: IngredientCategory;
  subCategory: string;
  /** Natural representative palette for this culinary family (cycled subtly per item) */
  palette: string[];
  defaultOrigin: string;
  /** [umami, acidity, sweetness, richness, heat, aroma] each 0..5 */
  defaultFlavor: [number, number, number, number, number, number];
  /** Template with {name} placeholder when an item omits a custom one-liner */
  oneLinerTemplate: string;
  culinaryRole: string;
  idealTemp: string;
  chefSecret: string;
  storageTip: string;
  pairingIds: string[];
  techniqueIds: string[];
  items: CompactEncyclopediaItem[];
}
